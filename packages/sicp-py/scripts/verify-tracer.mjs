import {traceResult} from './trace-result.mjs';
import {compareExpected} from "./compare.mjs";
import {chromium,firefox} from '@playwright/test';
import {createServer} from 'node:http';
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url), read=p=>readFileSync(new URL(p,root),'utf8');
const manifest=JSON.parse(read('manifest.json'));
const native=JSON.parse(read('reports/native.json'));
const verificationVersion=2;
const browserName=process.env.SICPY_BROWSER||'chrome';
const ids=process.env.SICPY_IDS?.split(',') || JSON.parse(read('scripts/tracer-candidates.json')).ids;
const items=manifest.examples.filter(x=>x.source&&ids.includes(x.id));
const report=new URL(process.env.SICPY_REPORT||`reports/${browserName}-tracer.json`,root);
const results=new Map((existsSync(report)?JSON.parse(readFileSync(report)).results:[]).map(x=>[x.id,x]));
const server=createServer((req,res)=>{
 const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 if(path==='/fixture.html'){res.setHeader('Content-Type','text/html');res.end('<!doctype html><html><head></head><body></body></html>');return;}
 const file=new URL(path.startsWith('/docs/')?'public'+path:'dist'+path,root);
 if(!file.href.startsWith(root.href)){res.writeHead(403);res.end();return;}
 try {res.setHeader('Content-Type',file.pathname.endsWith('.js')?'text/javascript':file.pathname.endsWith('.css')?'text/css':file.pathname.endsWith('.json')?'application/json':file.pathname.endsWith('.wasm')?'application/wasm':file.pathname.endsWith('.html')?'text/html':file.pathname.endsWith('.svg')?'image/svg+xml':'text/plain');res.end(readFileSync(file));}catch{res.writeHead(404);res.end('Not found');}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
let browser,page,session,version,context;
const driver=process.env.SAFARI_DRIVER||'http://127.0.0.1:4445';
async function command(path,data,method='POST') {const response=await fetch(driver+path,{method,headers:{'Content-Type':'application/json'},body:data===undefined?undefined:JSON.stringify(data),signal:AbortSignal.timeout(240000)});const json=await response.json();if(json.value?.error)throw Error(json.value.message);return json.value;}
async function navigate(){if(session)await command('/session/'+session+'/url',{url:origin+'/fixture.html'});else {if(page)await page.close();page=await context.newPage();page.on('requestfailed',r=>{if(process.env.SICPY_DEBUG)console.log('FAILED',r.url(),r.failure()?.errorText)});page.on('console',m=>{if(process.env.SICPY_DEBUG)console.log(m.type(),m.text())});page.on('pageerror',e=>{if(process.env.SICPY_DEBUG)console.log('PAGE ERROR',String(e))});await page.goto(origin+'/fixture.html');}}
async function evaluate(fn,arg){if(!session)return Promise.race([page.evaluate(fn,arg),new Promise((_,reject)=>{const t=setTimeout(()=>reject(Error('Browser operation exceeded 180 seconds')),180000);t.unref();})]);const value=await command('/session/'+session+'/execute/async',{script:`const done=arguments[arguments.length-1];Promise.resolve((${fn.toString()})(arguments[0])).then(result=>done({result}),e=>done({error:String(e.stack||e)}));`,args:[arg??null]});if(value.error)throw Error(value.error);return value.result;}
function save(){writeFileSync(report,JSON.stringify({checkedAt:new Date().toISOString(),browser:browserName,version,execution:'fresh-page tp-python simple; real trace drawer and Worker; recorded values compared with the book',results:[...results.values()]},null,2)+'\n');}
try{
 if(browserName==='safari'){const s=await command('/session',{capabilities:{alwaysMatch:{browserName:'safari'}}});session=s.sessionId;version=s.capabilities.browserVersion;await command('/session/'+session+'/timeouts',{script:180000,pageLoad:60000,implicit:0});}
 else {browser=await ({chromium,chrome:chromium,firefox}[browserName]).launch(browserName==='chrome'?{channel:'chrome'}:{});version=browser.version();context=await browser.newContext();}
 for(const item of items){const start=performance.now(),id=item.id;
 const result={id,verificationVersion,query:item.query,sourceHash:createHash('sha256').update(read('public/docs/'+item.source)).digest('hex')};
 try {
 await navigate();
 Object.assign(result,await evaluate(async item=>{
   await import('/@tp/tp-components/components/python/python.js');
   const c=document.createElement('tp-python');c.setAttribute('mode','simple');c.setAttribute('tracer','');c.setAttribute('src','/docs/'+item.source);c.setAttribute('query',item.query);document.body.append(c);
   const until=async f=>{const start=Date.now();while(!f()){if(Date.now()-start>90000)throw Error('Trace loading timeout');await new Promise(r=>setTimeout(r,50));}};
   await until(()=>c.querySelector('tp-code-editor')?.getValue()?.trim());
   const button=c.querySelector('.tp-interpreter-prompt > [data-command="trace"]');
   if(!button?.getBoundingClientRect().width)throw Error('Trace button not visible in simple mode');
   button.click();
   await until(()=>c.querySelector('tp-python-tracer'));
   const t=c.querySelector('tp-python-tracer');if(!t)throw Error('Missing tracer drawer');
   await until(()=>JSON.parse(t.getCode()).trace?.length);
   const data=JSON.parse(t.getCode()),last=data.trace.at(-1);
   t.lastStep();t.firstStep();t.nextStep();
   let expressionValues;
   if(item.id==='1.1.1-15') {
     const expressions=data.trace.map((step,index)=>({step,index})).filter(x=>x.step.expression);
     expressionValues=expressions.map(x=>x.step.expression.value);
     if(JSON.stringify(expressionValues)!==JSON.stringify([8,8,16,48,3,9,57]))throw Error('Wrong intermediate values: '+JSON.stringify(expressionValues));
     for(const {step,index} of expressions) {
       t.goTo(index);
       const marked=[...t.querySelectorAll('[data-role=recorded] mark')].map(x=>x.textContent).join('\n');
       const expected=data.code.slice(step.source_range.start,step.source_range.end);
       if(marked!==expected)throw Error('Incorrect subexpression highlight: '+marked+' vs '+expected);
       if(!t.querySelector('[data-role=expression]').textContent.includes(String(step.expression.value)))throw Error('Missing intermediate value');
     }
     t.previousStep();t.nextStep();
   }
   const recording=t.getCode();
   const url=URL.createObjectURL(new Blob([recording],{type:'application/json'}));
   t.trace=url;await t.refresh();t.lastStep();
   const replayUnchanged=t.getCode()===recording;
   if(item.id==='1.1.1-15') {
     const index=data.trace.findLastIndex(s=>s.expression);
     for(const theme of ['light','dark']) {
       t.setAttribute('theme',theme);t.goTo(index);
       const panel=t.querySelector('[data-role=expression]');
       if(panel.hidden||!panel.textContent.includes('57')||!t.querySelector('[data-role=recorded] mark'))throw Error('Missing replayed expression value/highlight in '+theme);
       t.previousStep();t.nextStep();
     }
   }
   URL.revokeObjectURL(url);
   return {expressionValues,expressionStep:[...data.trace].reverse().find(s=>s.expression),replayUnchanged,buttonClick:true,output:last.stdout,returnStep:[...data.trace].reverse().find(s=>s.event==='return'&&s.func_name!=='<module>'&&s.stack_to_render?.some(f=>Object.hasOwn(f.encoded_locals,'__return__'))),last,events:data.trace.map(x=>x.event),steps:data.trace.length,drawerWidth:c.querySelector('tp-drawer').getAttribute('width'),hasSource:data.code.includes(item.query)||(item.id==='1.1.1-15'&&data.query?.replace(/\s+/g,' ')===item.query.replace(/\s+/g,' '))};
 },item));
 result.value=traceResult(result.last,result.returnStep,item.query,result.expressionStep);
 const reference=native.find(r=>r.kind==='example'&&r.id===item.id&&r.passed&&r.sourceHash===result.sourceHash&&r.query===item.query);
 if(!reference)throw Error('Missing current independent Python result');
 result.comparison=compareExpected(result.value,item.expected??reference.display??reference.value);
 result.reference=item.expected==null?'independent CPython execution':'book';
 const numeric=Number(reference.display??reference.value);
 if(Number.isFinite(numeric)&&Number.isFinite(Number(result.value))) {
   result.fullPrecision=Number(result.value)===numeric;
   if(!result.fullPrecision)throw Error('Recorded number lost precision: '+result.value+' vs '+numeric);
 }
 delete result.last;delete result.returnStep;delete result.expressionStep;
 result.passed=result.replayUnchanged && result.comparison.passed && result.steps>1 && result.hasSource && result.drawerWidth==='75%' && !result.events.some(e=>/exception|limit/.test(e));
 }catch(e){result.passed=false;result.error=String(e.stack||e);}
 result.milliseconds=Math.round(performance.now()-start);results.set(id,result);save();console.log(id,result.passed?'PASS':'FAIL',result.milliseconds,result.error||(!result.passed?JSON.stringify(result.comparison):''));
 }
}finally{if(browser)await browser.close();if(session)await command('/session/'+session,undefined,'DELETE').catch(()=>{});server.closeAllConnections();server.close();}
if(items.some(x=>!results.get(x.id||x.number)?.passed))process.exitCode=1;

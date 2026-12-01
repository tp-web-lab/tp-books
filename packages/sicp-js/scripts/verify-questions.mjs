import {chromium,firefox} from '@playwright/test';
import {createServer} from 'node:http';
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url), read=p=>readFileSync(new URL(p,root),'utf8');
const manifest=JSON.parse(read('manifest.json'));
const batch=false;
const kind='exercise', browserName=process.env.SICPJS_BROWSER||'chrome';
const ids=process.env.SICPJS_IDS?.split(',');
let items=(kind==='exercise'?manifest.exercises.filter(x=>x.test):manifest.examples.filter(x=>x.source)).filter(x=>!ids||ids.includes(x.id||x.number));
const report=new URL(process.env.SICPJS_REPORT||`reports/${browserName}-${kind}.json`,root);
const results=new Map((existsSync(report)?JSON.parse(readFileSync(report)).results:[]).map(x=>[x.id,x]));
if(process.env.SICPJS_RESUME==='1')items=items.filter(item=>{const previous=results.get(item.id||item.number);return !previous?.passed || previous.sourceHash!==createHash('sha256').update(read('public/docs/'+(item.solution||item.source))).digest('hex') || (kind==='example'&&(!previous.comparison||previous.query!==item.query)) || (kind==='exercise'&&previous.testHash!==createHash('sha256').update(read('public/docs/'+item.test)).digest('hex'));});
const server=createServer((req,res)=>{
 const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 if(path==='/fixture.html'){res.setHeader('Content-Type','text/html');res.end('<!doctype html><html><head></head><body></body></html>');return;}
 const file=new URL(path.startsWith('/docs/')?'public'+path:'dist'+path,root);
 if(!file.href.startsWith(root.href)){res.writeHead(403);res.end();return;}
 try {res.setHeader('Content-Type',file.pathname.endsWith('.js')?'text/javascript':file.pathname.endsWith('.css')?'text/css':file.pathname.endsWith('.json')?'application/json':file.pathname.endsWith('.wasm')?'application/wasm':file.pathname.endsWith('.html')?'text/html':file.pathname.endsWith('.svg')?'image/svg+xml':'text/plain');res.end(readFileSync(file));}catch{res.writeHead(404);res.end('Not found');}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
let browser,page,session,version,context,batchReady=false;
const driver=process.env.SAFARI_DRIVER||'http://127.0.0.1:4445';
async function command(path,data,method='POST') {const response=await fetch(driver+path,{method,headers:{'Content-Type':'application/json'},body:data===undefined?undefined:JSON.stringify(data),signal:AbortSignal.timeout(240000)});const json=await response.json();if(json.value?.error && "message" in json.value)throw Error(json.value.message);return json.value;}
async function navigate(){if(session)await command('/session/'+session+'/url',{url:origin+'/fixture.html'});else {if(page)await page.close();page=await context.newPage();page.on('requestfailed',r=>{if(process.env.SICPJS_DEBUG)console.log('FAILED',r.url(),r.failure()?.errorText)});page.on('console',m=>{if(process.env.SICPJS_DEBUG)console.log(m.type(),m.text())});page.on('pageerror',e=>{if(process.env.SICPJS_DEBUG)console.log('PAGE ERROR',String(e))});await page.goto(origin+'/fixture.html');}}
async function evaluate(fn,arg){if(!session)return Promise.race([page.evaluate(fn,arg),new Promise((_,reject)=>{const t=setTimeout(()=>reject(Error('Browser operation exceeded 180 seconds')),180000);t.unref();})]);const value=await command('/session/'+session+'/execute/async',{script:`const done=arguments[arguments.length-1];Promise.resolve((${fn.toString()})(arguments[0])).then(result=>done({result}),e=>done({error:String(e.stack||e)}));`,args:[arg??null]});if(value.error)throw Error(value.error);return value.result;}
function save(){writeFileSync(report,JSON.stringify({checkedAt:new Date().toISOString(),browser:browserName,version,kind,execution:batch?'tp-javascript public run; fresh JavaScript context per case, reused engine':'fresh page and real component per case',results:[...results.values()]},null,2)+'\n');}
try{
 if(browserName==='safari'){const s=await command('/session',{capabilities:{alwaysMatch:{browserName:'safari'}}});session=s.sessionId;version=s.capabilities.browserVersion;await command('/session/'+session+'/timeouts',{script:180000,pageLoad:60000,implicit:0});}
 else {browser=await ({chromium,chrome:chromium,firefox}[browserName]).launch(browserName==='chrome'?{channel:'chrome'}:{});version=browser.version();context=await browser.newContext();}
 for(const item of items){const start=performance.now(),id=item.id||item.number;const result={id,query:item.query,checkedAt:new Date().toISOString(),method:batch?'tp-javascript run, reused engine and fresh namespace':'fresh-page component UI',...(item.test?{testHash:createHash('sha256').update(read('public/docs/'+item.test)).digest('hex')}:{}),sourceHash:createHash('sha256').update(read('public/docs/'+(item.solution||item.source))).digest('hex')};
 try{
  if(!batch || !batchReady){await navigate();batchReady=true;}
  {
   await evaluate(async item=>{
    await import('/@tp/tp-components/components/javascript-interpreter-question/javascript-interpreter-question.js');
    const q=document.createElement('tp-javascript-interpreter-question');q.setAttribute('open','');q.setAttribute('src','/docs/'+item.file);document.body.append(q);
    const start=Date.now();while(!q.querySelector('[data-tp-question-form-content] tp-code-editor')?.getValue().includes('run_exercise')){if(Date.now()-start>60000)throw Error('Question loading timeout');await new Promise(r=>setTimeout(r,50));}
   },item);
   async function submit(source){return evaluate(async source=>{
    const q=document.querySelector('tp-javascript-interpreter-question'),e=q.querySelector('[data-tp-question-form-content] tp-code-editor');q.querySelector('tp-iframe[title="Test execution"] iframe')?.contentDocument?.querySelector('[data-tp-test-results]')?.remove();e.setValue(source);e.dispatchEvent(new CustomEvent('tp-code-editor-change',{bubbles:true,detail:{value:source}}));q.submit();
    const start=Date.now();let report;while(!(report=q.querySelector('tp-iframe[title="Test execution"] iframe')?.contentDocument?.querySelector('[data-tp-test-results][data-test-complete]'))){if(Date.now()-start>120000)throw Error('Tests timeout');await new Promise(r=>setTimeout(r,50));}
    return {status:report.getAttribute('data-test-result'),rows:[...report.querySelectorAll('tbody tr')].map(r=>r.textContent)};
   },source);}
   result.mutant=await submit('function run_exercise() { return "wrong answer"; }');result.solution=await submit(read('public/docs/'+item.solution));result.passed=result.mutant.status==='failed'&&result.solution.status==='passed';
   result.solutionPanel=await evaluate(async()=>{const q=document.querySelector('tp-javascript-interpreter-question');q.openSolutionPanel();const start=Date.now();while(true){const text=q.querySelector('[data-tp-question-solution-content]')?.textContent||'';if(text.includes('function run_exercise')&&!text.includes('::include{'))return {expanded:true,characters:text.length};if(Date.now()-start>15000)throw Error('Solution source include did not expand: '+(q.querySelector('[data-tp-question-solution-content]')?.outerHTML||q.innerHTML).slice(-5000));await new Promise(r=>setTimeout(r,50));}});

  }
 }catch(e){result.passed=false;result.error=String(e.stack||e);batchReady=false;if(batch&&page&&!session){await page.close().catch(()=>{});page=undefined;}}
 result.milliseconds=Math.round(performance.now()-start);results.set(id,result);save();console.log(id,result.passed?'PASS':'FAIL',result.milliseconds,result.error||(!result.passed?JSON.stringify(result).slice(-1500):''));
 }
}finally{if(browser)await browser.close();if(session)await command('/session/'+session,undefined,'DELETE').catch(()=>{});server.closeAllConnections();server.close();}
if(items.some(x=>!results.get(x.id||x.number)?.passed))process.exitCode=1;

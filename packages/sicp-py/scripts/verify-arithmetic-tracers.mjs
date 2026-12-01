import {expandExerciseSources} from '../../sicp/scripts/exercise-files.mjs';
import {chromium,firefox} from '@playwright/test';
import {createServer} from 'node:http';
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve,extname} from 'node:path';
import {compareResult} from '../../sicp/scripts/compare-results.mjs';
import {compareExpected} from './compare.mjs';
import {traceResult} from './trace-result.mjs';
const roots={sicp:new URL('../../sicp/',import.meta.url),'sicp-py':new URL('../',import.meta.url)};
const read=(book,path)=>readFileSync(new URL(path,roots[book]),'utf8');
const json=(book,path)=>JSON.parse(read(book,path));
const selected=json('sicp-py',process.env.SELECTION||'scripts/arithmetic-tracers.json');
const reportPrefix=process.env.REPORT_PREFIX||'arithmetic-tracer';
const name=process.env.BROWSER||'chrome',probe=process.env.PROBE==='1';
const runtime=resolve(fileURLToPath(roots.sicp),'node_modules/@tp/tp-components/dist');
const report={browser:name,checkedAt:new Date().toISOString(),probe,results:[]};
const server=createServer((req,res)=>{
 const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 if(path==='/__codec.js'){res.setHeader('Content-Type','text/javascript');res.end(readFileSync(resolve(runtime,'../src/components/trace/trace-codec.js')));return;}
 if(path==='/fixture'){res.setHeader('Content-Type','text/html');res.end('<!doctype html><body></body>');return;}
 const match=path.match(/^\/book\/(sicp(?:-py)?)\/(.*)$/);
 const base=match?resolve(fileURLToPath(roots[match[1]]),'public'):runtime;
 const file=resolve(base,match?match[2]:'.'+path);
 if(!file.startsWith(base+'/')){res.writeHead(403).end();return;}
 try{res.setHeader('Content-Type',({'.js':'text/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.wasm':'application/wasm','.svg':'image/svg+xml'})[extname(file)]||'text/plain');res.end(readFileSync(file));}catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
const driver=process.env.SAFARI_DRIVER_URL||'http://127.0.0.1:4445';
async function command(path,data,method='POST'){
 const res=await fetch(driver+path,{method,headers:{'Content-Type':'application/json'},body:data===undefined?undefined:JSON.stringify(data),signal:AbortSignal.timeout(180000)});const j=await res.json();if(j.value?.error)throw Error(JSON.stringify(j.value));return j.value;
}
let browser,page,session;
async function evaluate(fn,arg){
 if(page)return page.evaluate(fn,arg);
 const r=await command('/session/'+session+'/execute/async',{script:`const done=arguments[arguments.length-1];Promise.resolve((${fn.toString()})(arguments[0])).then(result=>done({result}),e=>done({error:String(e.message)+"; "+String(e.stack||e)}));`,args:[arg]});if(r.error)throw Error(r.error);return r.result;
}
function synchronizePythonReport(){
 const path=new URL(`reports/${name}-tracer.json`,roots['sicp-py']);
 const previous=JSON.parse(readFileSync(path,'utf8'));
 const updates=report.results.filter(x=>x.book==='sicp-py');
 if(!updates.length)return;
 const results=new Map(previous.results.map(x=>[x.id,x]));
 for(const row of updates)results.set(row.id,{...row,checkedAt:report.checkedAt,fullPrecision:row.passed,arithmeticVerification:reportPrefix==='arithmetic-tracer',shortVerification:reportPrefix==='short-tracer'});
 writeFileSync(path,JSON.stringify({...previous,checkedAt:report.checkedAt,version:report.version,execution:'Retained checks plus refreshed selection through real interpreter buttons and drawers',results:[...results.values()]},null,2)+'\n');
}
function save(){for(const book of Object.keys(roots).filter(book=>selected[book]?.length))writeFileSync(new URL(`reports/${reportPrefix}-${name}.json`,roots[book]),JSON.stringify({...report,results:report.results.filter(x=>x.book===book)},null,2)+'\n');}
try{
 if(name==='safari'){const r=await command('/session',{capabilities:{alwaysMatch:{browserName:'safari'}}});session=r.sessionId;report.version=r.capabilities.browserVersion;await command('/session/'+session+'/timeouts',{script:120000,pageLoad:60000});}
 else{browser=await(name==='firefox'?firefox:chromium).launch(name==='chrome'?{channel:'chrome'}:{});report.version=browser.version();page=await browser.newPage({viewport:{width:1450,height:1000}});}
 for(const book of Object.keys(roots)){
  const language=book==='sicp'?'scheme':'python';
  const examples=book==='sicp'?json(book,'examples.json'):json(book,'manifest.json').examples;
  for(const selection of selected[book]){
   const item=examples.find(x=>x.id===selection.id),start=performance.now();
   const source=book==='sicp'?`examples/${item.id}.scm`:item.source;
   const sourceHash=createHash('sha256').update(read(book,'public/docs/'+source)).digest('hex');
   const hostId=book==='sicp'?item.id:'example-'+item.id;
   const rawPageSource=read(book,'public/docs/'+item.page);
   const pageSource=book==='sicp'?expandExerciseSources(rawPageSource,roots.sicp):rawPageSource;
   const definition=book==='sicp'?pageSource.match(new RegExp('::: tp-scheme \\{[^\\n]*id="'+hostId+'"[^\\n]*'))?.[0]:pageSource.match(new RegExp('<tp-python\\b[^>]*id="'+hostId+'"[^>]*>'))?.[0];
   const published=Boolean(definition&&/\stracer(?:\s|>|\})/.test(definition));
   const row={book,id:item.id,sourceHash,query:item.query,published,verificationVersion:2};
   try{
    if(!probe&&!published)throw Error('Trace attribute missing from generated book page');
    if(page)await page.goto(origin+'/fixture');else await command('/session/'+session+'/url',{url:origin+'/fixture'});
    Object.assign(row,await evaluate(async ({book,language,item,source,selection,hostId})=>{
     const assert=(ok,msg)=>{if(!ok)throw Error(msg);};
     const until=async f=>{const end=Date.now()+90000;while(!f()){if(Date.now()>end)throw Error('Timed out');await new Promise(r=>setTimeout(r,50));}};
     const {unpackTrace}=await import('/__codec.js');
     await import(`/components/${language}/${language}.js`);
     const c=document.createElement(`tp-${language}`);c.id=hostId;c.setAttribute('mode','simple');c.setAttribute('tracer','');c.setAttribute('src',`/book/${book}/docs/${source}`);c.setAttribute('query',item.query);document.body.append(c);
     await until(()=>c.querySelector('tp-code-editor')?.getValue()?.trim());
     const button=c.querySelector('.tp-interpreter-prompt > [data-command="trace"]');assert(button?.getBoundingClientRect().width>0,'Missing trace button');button.click();
     await until(()=>c.querySelector(`tp-${language}-tracer`));let t=c.querySelector(`tp-${language}-tracer`);
     await until(()=>unpackTrace(JSON.parse(t.getCode())).trace.length>0);
     const recording=t.getCode(),data=unpackTrace(JSON.parse(recording)),last=data.trace.at(-1);
     assert(data.query?.replace(/\s+/g,' ')===item.query.replace(/\s+/g,' '),'Recorded query differs from book');
     const errors=data.trace.filter(s=>s.exception_msg);
     if(selection.expectedError) {
      assert(errors.length===1&&last.event==='exception'&&last.exception_msg===selection.expectedError,'Unexpected error: '+JSON.stringify(last));
      t.lastStep();assert(t.textContent.includes(selection.expectedError),'Expected error not displayed');
     } else assert(!errors.length,'Recorder failed: '+JSON.stringify(last));
     const expressions=data.trace.map((s,i)=>({s,i})).filter(({s})=>s.expression);
     const number=v=>Array.isArray(v)&&['SCHEME','SPECIAL_FLOAT'].includes(v[0])?Number(v[1]):typeof v==='number'?v:NaN;
     const numeric=expressions.filter(({s})=>Number.isFinite(number(s.expression.value)));
     const values=numeric.map(({s})=>number(s.expression.value));
     if(selection.values)assert(JSON.stringify(values)===JSON.stringify(selection.values),'Unexpected intermediate values '+JSON.stringify(values));
     if(selection.checks)for(const [code,value] of selection.checks)assert(numeric.some(({s})=>data.code.slice(s.source_range.start,s.source_range.end).replace(/\s+/g,' ')===code&&number(s.expression.value)===value),'Missing '+code+' = '+value);
     const inspect=()=>{if(selection.expectedError){t.lastStep();assert(t.querySelector('[data-role=stdout]')?.textContent.includes(selection.expectedError),'Expected diagnostic missing from output');} for(const theme of ['light','dark']){
      t.setAttribute('theme',theme);
      for(const {s,i} of (selection.sampleHighlights ? numeric.filter((_,n)=>n===0||n===Math.floor(numeric.length/2)||n===numeric.length-1) : numeric)){
       t.goTo(i);const marks=[...t.querySelectorAll('[data-role=recorded] mark')].map(x=>x.textContent).join('\n');
       assert(marks===data.code.slice(s.source_range.start,s.source_range.end),'Wrong highlight');
       const panel=t.querySelector('[data-role=expression]');const value=Array.isArray(s.expression.value)?s.expression.value[1]:String(s.expression.value);
       assert(!panel.hidden&&panel.textContent.includes(value),'Missing expression value');
       t.previousStep();t.nextStep();assert(panel.textContent.includes(value),'Lost intermediate step');
      }
     }};
     inspect();assert(c.querySelector('tp-drawer').getAttribute('width')==='75%','Wrong drawer width');
     const Worker=window.Worker;window.Worker=class{constructor(){throw Error('Replay started a Worker');}};
     const url=URL.createObjectURL(new Blob([recording],{type:'application/json'}));const original=t;t=document.createElement(`tp-${language}-tracer`);t.setAttribute('trace',url);document.body.append(t);await t.refresh();assert(t.getCode()===recording,'Replay changed recording or failed to load');inspect();t.remove();t=original;URL.revokeObjectURL(url);window.Worker=Worker;
     return {savedBytes:recording.length,queryOutput:data.query_stdout,expectedError:selection.expectedError,error:last.exception_msg,events:data.trace.map(s=>s.event),drawerWidth:"75%",hasSource:true,expressionValues:values,sourceHighlights:true,previousNext:true,lightDark:true,replayUnchanged:true,buttonClick:true,steps:data.trace.length,output:last.stdout,last,returnStep:[...data.trace].reverse().find(s=>s.event==='return'&&s.func_name!=='<module>'&&s.stack_to_render?.some(f=>Object.hasOwn(f.encoded_locals,'__return__'))),expressionStep:[...data.trace].reverse().find(s=>s.expression)};
    },{book,language,item,source,selection,hostId}));
    if(book==='sicp'){
     row.comparison=compareResult(item,{actual:row.output,queryOutput:row.queryOutput,error:row.error});if(!['passed','equivalent','exercise-result','expected-error'].includes(row.comparison.status))throw Error('Book output differs: '+JSON.stringify(row.comparison));
    }else{
     row.reference=item.expected==null?'independent CPython execution':'book and independent CPython execution';
     row.value=traceResult(row.last,row.returnStep,item.query,row.expressionStep);
     if(row.value==="None" && item.expected!=null && item.expected!=="None" && row.output?.trim())row.value=row.output.trim();
     const native=json(book,'reports/native.json').find(x=>x.kind==='example'&&x.id===item.id&&x.sourceHash===sourceHash&&x.query===item.query&&x.passed);
     if(!native)throw Error('Missing independent CPython result');
     if((row.output||'').trim()!==(native.stdout||'').trim())throw Error('Printed output differs from CPython');
     const nativeExpected=row.value!=="None" && native.value==="None" && native.stdout?.trim()?native.stdout.trim():native.display??native.value;
     if(!compareExpected(row.value,nativeExpected).passed)throw Error('Result differs from independent CPython');
     row.comparison=compareExpected(row.value,item.expected??native.display??native.value);
     if(!row.comparison.passed||(Number.isFinite(Number(row.value))&&Number.isFinite(Number(native.display??native.value))&&Number(row.value)!==Number(native.display??native.value)))throw Error('Result differs from CPython/book');
    }
    row.passed=true;
   }catch(error){row.passed=false;row.error=String(error.stack||error);}
   delete row.last;delete row.returnStep;delete row.expressionStep;
   row.milliseconds=Math.round(performance.now()-start);report.results.push(row);save();console.log(book,item.id,row.passed?'PASS':'FAIL',row.milliseconds,row.error||'');
  }
 }
}finally{if(browser)await browser.close();if(session)await command('/session/'+session,undefined,'DELETE').catch(()=>{});server.closeAllConnections();server.close();}
synchronizePythonReport();
if(report.results.some(r=>!r.passed))process.exitCode=1;

import {falseAnswer} from './exercise-tests/false-answer.mjs';
// Installed Safari via Apple's WebDriver; exercises the actual question components.
import {createServer} from 'node:http';
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {startVerificationGuard,webdriverCommand} from './browser-verification-guard.mjs';
const root=new URL('../',import.meta.url);
const read=p=>readFileSync(new URL(p,root),'utf8');
const hash=s=>createHash('sha256').update(s).digest('hex');
const ids=process.env.SICP_IDS?.split(',');
const items=JSON.parse(read('exercises.json')).filter(r=>r.file&&(!ids||ids.includes(r.number)));
if(ids)items.sort((a,b)=>ids.indexOf(a.number)-ids.indexOf(b.number));
const report=new URL('exercise-tests-verification-safari.json',root);
const previous=existsSync(report)?JSON.parse(readFileSync(report)):{results:[]};
const results=new Map(previous.results.map(r=>[r.number,r]));
const attempts=previous.attempts??[];
const checked=[];
const longBudget=Number(process.env.SICP_LONG_TEST_TIMEOUT||1800000);
const guard=startVerificationGuard();
const server=createServer((req,res)=>{
 const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 if(path==='/sicp-test-fixture.html'){res.setHeader('Content-Type','text/html');res.end('<!doctype html><html><body></body></html>');return;}
 const prefix=path.startsWith('/sicp-feedback/')?'public/docs/':'dist/';
 const file=new URL(prefix+path.replace(/^\/sicp-feedback\//,'').replace(/^\//,''),root);
 if(!file.href.startsWith(new URL(prefix,root).href)){res.writeHead(403);res.end();return;}
 try{res.setHeader('Content-Type',file.pathname.endsWith('.js')?'text/javascript':file.pathname.endsWith('.css')?'text/css':file.pathname.endsWith('.json')?'application/json':file.pathname.endsWith('.wasm')?'application/wasm':file.pathname.endsWith('.svg')?'image/svg+xml':'text/plain');res.end(readFileSync(file));}catch{res.writeHead(404);res.end('Not found');}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port;
const driver=process.env.SAFARI_DRIVER||'http://127.0.0.1:4445';
let session,version,commandTimings=[],budget=240000;
const command=async(path,data,method='POST')=>{
 const start=performance.now();
 try{return await webdriverCommand(driver+path,data,{method,timeoutMilliseconds:path.endsWith('/execute/async')?budget+10000:65000});}
 finally{commandTimings.push({command:path.split('/').slice(3).join('/'),milliseconds:Math.round(performance.now()-start)});}
};
const evaluate=(fn,arg)=>command('/session/'+session+'/execute/async',{script:`const done=arguments[arguments.length-1];Promise.resolve((${fn.toString()})(arguments[0])).then(result=>done({result}),error=>done({error:String(error.stack||error)}));`,args:[arg??null]}).then(v=>{if(v.error)throw Error(v.error);return v.result;});
const save=()=>writeFileSync(report,JSON.stringify({checkedAt:new Date().toISOString(),browser:'Safari',version,environment:guard.snapshot(),attempts,results:[...results.values()].sort((a,b)=>a.number.localeCompare(b.number,undefined,{numeric:true}))},null,2)+'\n');
try{
 const created=await command('/session',{capabilities:{alwaysMatch:{browserName:'safari'}}});session=created.sessionId;version=created.capabilities.browserVersion;
 for(const item of items){
  const start=performance.now(),mark=guard.mark();commandTimings=[];budget=item.number==='5.50'?longBudget:240000;
  const source=read(`public/docs/exercises/exercise-${item.number.replace('.','-')}.solution.scm`),tests=read('public/docs/'+item.test);
  const record={number:item.number,component:item.component,test:item.test,solutionSignature:hash(source),testSignature:hash(tests),checkedAt:new Date().toISOString()};
  let fatal=false;
  try{
   await command('/session/'+session+'/timeouts',{script:budget,pageLoad:60000,implicit:0});
   await command('/session/'+session+'/url',{url:origin+'/sicp-test-fixture.html'});
   await evaluate(async item=>{
    await import(`/@tp/tp-components/components/${item.component.slice(3)}/${item.component.slice(3)}.js`);
    const q=document.createElement(item.component);q.setAttribute('open','');q.setAttribute('src','/sicp-feedback/'+item.file);document.body.append(q);
    const start=Date.now();
    while(!q.querySelector('[data-tp-question-form-content] tp-code-editor')?.getValue().includes('implement the requested program')||(item.kind==='playground'&&q.ready!==true)){
     if(Date.now()-start>90000)throw Error('Question loading timeout');await new Promise(r=>setTimeout(r,50));
    }
   },item);
   const submit=source=>evaluate(async({name,source,budget})=>{
    const start=performance.now(),q=document.querySelector(name),editor=q.querySelector('[data-tp-question-form-content] tp-code-editor');
    editor.setValue(source);editor.dispatchEvent(new CustomEvent('tp-code-editor-change',{bubbles:true,detail:{value:source}}));
    await q.submit();
    let report;
    while(!(report=q.querySelector('tp-iframe[title="Test execution"] iframe')?.contentDocument?.querySelector('[data-tp-test-results][data-test-complete]'))){
     if(performance.now()-start>budget-5000)throw Error('Test completion timeout');await new Promise(r=>setTimeout(r,50));
    }
    return {status:report.getAttribute('data-test-result'),rows:[...report.querySelectorAll('tbody tr')].map(r=>r.textContent),assertions:[...report.querySelectorAll('tbody tr')].map(r=>r.getAttribute('data-test-status')),milliseconds:Math.round(performance.now()-start)};
   },{name:item.component,source,budget});
   const mutant=falseAnswer(item);record.mutantStrategy=mutant.strategy;
   record.mutant=await submit(mutant.source);
   if(record.mutant.status!=='failed')throw Error('Incorrect answer was accepted');
   if(mutant.strategy==='demonstration-only'&&record.mutant.assertions[0]!=='passed')throw Error('Demonstration-only answer must pass the original scenario before failing new checks');
   record.solution=await submit(source);
   if(record.solution.status!=='passed')throw Error('Proposed solution failed its tests');
   record.passed=true;
  }catch(error){record.passed=false;record.error=String(error.message??error);fatal=error.code==='WEBDRIVER_HOST_TIMEOUT';}
  finally{Object.assign(record,{milliseconds:Math.round(performance.now()-start),commandTimings,environment:guard.snapshot(mark)});const old=results.get(item.number);if(old&&!old.passed)attempts.push(old);results.set(item.number,record);checked.push(record);save();console.log(item.number,record.passed?'PASS':'FAIL',record.milliseconds+'ms',record.error??'',record.passed?'':JSON.stringify(record.solution?.rows));}
  if(fatal)break;
 }
 console.log(`${checked.filter(r=>r.passed).length}/${items.length} passed; ${items.length-checked.length} not attempted`);if(checked.length!==items.length||checked.some(r=>!r.passed))process.exitCode=1;
}finally{
 if(session)await command('/session/'+session,null,'DELETE').catch(()=>{});
 server.closeAllConnections();server.close();guard.stop();
}

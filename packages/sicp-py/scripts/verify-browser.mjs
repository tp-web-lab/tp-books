import {compareExpected} from "./compare.mjs";
import {chromium,firefox} from '@playwright/test';
import {createServer} from 'node:http';
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url), read=p=>readFileSync(new URL(p,root),'utf8');
const manifest=JSON.parse(read('manifest.json'));
const batch=process.env.SICPY_BATCH==='1';
const kind=process.env.SICPY_KIND||'example', browserName=process.env.SICPY_BROWSER||'chromium';
const ids=process.env.SICPY_IDS?.split(',');
let items=(kind==='exercise'?manifest.exercises.filter(x=>x.test):manifest.examples.filter(x=>x.source)).filter(x=>!ids||ids.includes(x.id||x.number));
const report=new URL(process.env.SICPY_REPORT||`reports/${browserName}-${kind}.json`,root);
const results=new Map((existsSync(report)?JSON.parse(readFileSync(report)).results:[]).map(x=>[x.id,x]));
if(process.env.SICPY_RESUME==='1')items=items.filter(item=>{const previous=results.get(item.id||item.number);return !previous?.passed || previous.sourceHash!==createHash('sha256').update(read('public/docs/'+(item.solution||item.source))).digest('hex') || (kind==='example'&&(!previous.comparison||previous.query!==item.query)) || (kind==='exercise'&&previous.testHash!==createHash('sha256').update(read('public/docs/'+item.test)).digest('hex'));});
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
async function command(path,data,method='POST') {const response=await fetch(driver+path,{method,headers:{'Content-Type':'application/json'},body:data===undefined?undefined:JSON.stringify(data),signal:AbortSignal.timeout(240000)});const json=await response.json();if(json.value?.error)throw Error(json.value.message);return json.value;}
async function navigate(){if(session)await command('/session/'+session+'/url',{url:origin+'/fixture.html'});else {if(page)await page.close();page=await context.newPage();page.on('requestfailed',r=>{if(process.env.SICPY_DEBUG)console.log('FAILED',r.url(),r.failure()?.errorText)});page.on('console',m=>{if(process.env.SICPY_DEBUG)console.log(m.type(),m.text())});page.on('pageerror',e=>{if(process.env.SICPY_DEBUG)console.log('PAGE ERROR',String(e))});await page.goto(origin+'/fixture.html');}}
async function evaluate(fn,arg){if(!session)return Promise.race([page.evaluate(fn,arg),new Promise((_,reject)=>{const t=setTimeout(()=>reject(Error('Browser operation exceeded 180 seconds')),180000);t.unref();})]);const value=await command('/session/'+session+'/execute/async',{script:`const done=arguments[arguments.length-1];Promise.resolve((${fn.toString()})(arguments[0])).then(result=>done({result}),e=>done({error:String(e.stack||e)}));`,args:[arg??null]});if(value.error)throw Error(value.error);return value.result;}
function save(){writeFileSync(report,JSON.stringify({checkedAt:new Date().toISOString(),browser:browserName,version,kind,execution:batch?'tp-python public run; fresh Python namespace per case, reused engine':'fresh page and real component per case',results:[...results.values()]},null,2)+'\n');}
try{
 if(browserName==='safari'){const s=await command('/session',{capabilities:{alwaysMatch:{browserName:'safari'}}});session=s.sessionId;version=s.capabilities.browserVersion;await command('/session/'+session+'/timeouts',{script:180000,pageLoad:60000,implicit:0});}
 else {browser=await ({chromium,chrome:chromium,firefox}[browserName]).launch(browserName==='chrome'?{channel:'chrome'}:{});version=browser.version();context=await browser.newContext();}
 for(const item of items){const start=performance.now(),id=item.id||item.number;const result={id,query:item.query,checkedAt:new Date().toISOString(),method:batch?'tp-python run, reused engine and fresh namespace':'fresh-page component UI',...(item.test?{testHash:createHash('sha256').update(read('public/docs/'+item.test)).digest('hex')}:{}),sourceHash:createHash('sha256').update(read('public/docs/'+(item.solution||item.source))).digest('hex')};
 try{
  if(!batch || !batchReady){await navigate();batchReady=true;}
  if(batch){
    Object.assign(result,await evaluate(async ({item,source,tests,kind})=>{
      await import('/@tp/tp-components/components/python/python.js');
      let c=document.querySelector('tp-python');
      if(!c){
        c=document.createElement('tp-python');c.setAttribute('mode','simple');
        c.setAttribute('value',`import json, sys, types, unittest, io, contextlib
def _sicpy_example(source, query):
    namespace={"__name__":"__main__"}
    exec(compile(source,"example.py","exec"),namespace)
    try: expression=compile(query,"<query>","eval")
    except SyntaxError:
        exec(compile(query,"<query>","exec"),namespace)
        return None
    return eval(expression,namespace)
def _sicpy_tests(source, tests):
    program=types.ModuleType("program")
    sys.modules["program"]=program
    exec(compile(source,"program.py","exec"),program.__dict__)
    module=types.ModuleType("exercise_tests")
    exec(compile(tests,"exercise.test.py","exec"),module.__dict__)
    output=io.StringIO()
    result=unittest.TextTestRunner(stream=output,verbosity=2).run(unittest.defaultTestLoader.loadTestsFromModule(module))
    print("__TP_RESULT__"+json.dumps({"passed":result.wasSuccessful(),"tests":result.testsRun,"output":output.getvalue()}))
`);document.body.append(c);
        const start=Date.now();while(!c.querySelector('tp-code-editor')?.getValue().includes('_sicpy_tests')){if(Date.now()-start>60000)throw Error('Interpreter load timeout');await new Promise(r=>setTimeout(r,50));}
        await c.run('0');
      }
      async function execute(command){c.clear();await c.run(command);const output=c.querySelector('.tp-interpreter-output')?.textContent||'';return output.slice(output.indexOf('\n')+1);}
      if(kind==='example')return {output:await execute('_sicpy_example('+JSON.stringify(source)+', '+JSON.stringify(item.query)+')'),svgCount:c.querySelectorAll('.tp-interpreter-output svg').length};
      async function submit(code){const output=await execute('_sicpy_tests('+JSON.stringify(code)+', '+JSON.stringify(tests)+')');const line=output.split('\n').find(x=>x.startsWith('__TP_RESULT__'));if(!line)throw Error(output);return JSON.parse(line.slice(13));}
      return {mutant:await submit('def run_exercise(): return "wrong answer"'),solution:await submit(source)};
    },{item,source:read('public/docs/'+(item.solution||item.source)),tests:item.test?read('public/docs/'+item.test):'',kind}));
    if(kind==='example'){
      result.comparison=item.expectedError?{kind:'intentional-error',passed:result.output.includes(item.expectedError)}:compareExpected(result.output,item.expected);
      result.passed=Boolean(result.comparison.passed&&(item.expectedError||!/(?:Error|Exception):/.test(result.output)));
    }else result.passed=!result.mutant.passed&&result.solution.passed&&result.solution.tests>0;
  }else if(kind==='example'){
   Object.assign(result,await evaluate(async item=>{
    await import('/@tp/tp-components/components/python/python.js');
    const c=document.createElement('tp-python');c.setAttribute('mode','simple');c.setAttribute('src','/docs/'+item.source);c.setAttribute('query',item.query);document.body.append(c);
    const start=Date.now();while(!c.querySelector('tp-code-editor')?.getValue()?.trim()){if(Date.now()-start>60000)throw Error('Source loading timeout');await new Promise(r=>setTimeout(r,50));}
    await c.run();return {output:c.querySelector('.tp-interpreter-output')?.textContent||'',html:c.querySelector('.tp-interpreter-output')?.innerHTML||''};
   },item));
   const error=/Traceback \(most recent call last\)|(?:Name|Type|Syntax|Recursion|Runtime|ModuleNotFound)Error:|Error: contradiction/.test(result.output);
   result.comparison=item.expectedError?{kind:'intentional-error',passed:result.output.includes(item.expectedError)}:compareExpected(result.output,item.expected);
   result.passed=item.expectedError?result.comparison.passed:!error&&result.output.replace(/\s+/g,' ').includes(item.query.replace(/\s+/g,' '))&&result.comparison.passed;
  }else{
   await evaluate(async item=>{
    await import('/@tp/tp-components/components/python-interpreter-question/python-interpreter-question.js');
    const q=document.createElement('tp-python-interpreter-question');q.setAttribute('open','');q.setAttribute('src','/docs/'+item.file);document.body.append(q);
    const start=Date.now();while(!q.querySelector('[data-tp-question-form-content] tp-code-editor')?.getValue().includes('run_exercise')){if(Date.now()-start>60000)throw Error('Question loading timeout');await new Promise(r=>setTimeout(r,50));}
   },item);
   async function submit(source){return evaluate(async source=>{
    const q=document.querySelector('tp-python-interpreter-question'),e=q.querySelector('[data-tp-question-form-content] tp-code-editor');q.querySelector('tp-iframe[title="Test execution"] iframe')?.contentDocument?.querySelector('[data-tp-test-results]')?.remove();e.setValue(source);e.dispatchEvent(new CustomEvent('tp-code-editor-change',{bubbles:true,detail:{value:source}}));q.submit();
    const start=Date.now();let report;while(!(report=q.querySelector('tp-iframe[title="Test execution"] iframe')?.contentDocument?.querySelector('[data-tp-test-results][data-test-complete]'))){if(Date.now()-start>120000)throw Error('Tests timeout');await new Promise(r=>setTimeout(r,50));}
    return {status:report.getAttribute('data-test-result'),rows:[...report.querySelectorAll('tbody tr')].map(r=>r.textContent)};
   },source);}
   result.mutant=await submit('def run_exercise():\n    return "wrong answer"\n');result.solution=await submit(read('public/docs/'+item.solution));result.passed=result.mutant.status==='failed'&&result.solution.status==='passed';
   result.solutionPanel=await evaluate(async()=>{const q=document.querySelector('tp-python-interpreter-question');q.openSolutionPanel();const start=Date.now();while(true){const text=q.querySelector('[data-tp-question-solution-content]')?.textContent||'';if(text.includes('def run_exercise')&&!text.includes('::include{'))return {expanded:true,characters:text.length};if(Date.now()-start>15000)throw Error('Solution source include did not expand: '+(q.querySelector('[data-tp-question-solution-content]')?.outerHTML||q.innerHTML).slice(-5000));await new Promise(r=>setTimeout(r,50));}});

  }
 }catch(e){result.passed=false;result.error=String(e.stack||e);batchReady=false;if(batch&&page&&!session){await page.close().catch(()=>{});page=undefined;}}
 if(item.id==='1.1.1-9'&&result.passed){result.directValueOnly=!/\bNone\b/.test(result.output)&&result.output.trim().endsWith('19');result.passed=result.directValueOnly;}
 result.milliseconds=Math.round(performance.now()-start);results.set(id,result);save();console.log(id,result.passed?'PASS':'FAIL',result.milliseconds,result.error||(!result.passed?JSON.stringify(result).slice(-1500):''));
 }
}finally{if(browser)await browser.close();if(session)await command('/session/'+session,undefined,'DELETE').catch(()=>{});server.closeAllConnections();server.close();}
if(items.some(x=>!results.get(x.id||x.number)?.passed))process.exitCode=1;

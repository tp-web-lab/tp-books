import {chromium,firefox} from '@playwright/test';
import {createServer} from 'node:http';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {extname} from 'node:path';
const root=new URL('../',import.meta.url),m=JSON.parse(readFileSync(new URL('manifest.json',root)));
const engine=process.env.SICPY_BROWSER||'chrome';
const selected=process.env.SICPY_PAGES?.split(',');
const pages=['1.1.6','1.1.5','notes','figures','exercises','examples','references'].map(id=>({id,file:id+'.md'}));
const server=createServer((req,res)=>{
 const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);const file=new URL('dist'+(path==='/'?'/index.html':path),root);
 if(!file.href.startsWith(new URL('dist/',root).href)){res.writeHead(403);res.end();return;}
 const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.wasm':'application/wasm','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
 try{res.setHeader('Content-Type',types[extname(file.pathname)]||'text/plain');res.end(readFileSync(file));}catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
let browser,page,session,version;const results=[];const driver=process.env.SAFARI_DRIVER||'http://127.0.0.1:4445';
async function command(path,data,method='POST'){const response=await fetch(driver+path,{method,headers:{'Content-Type':'application/json'},body:data===undefined?undefined:JSON.stringify(data),signal:AbortSignal.timeout(100000)});const json=await response.json();if(json.value?.error)throw Error(json.value.message);return json.value;}
async function evaluate(fn,arg){if(!session)return page.evaluate(fn,arg);const value=await command('/session/'+session+'/execute/async',{script:`const done=arguments[arguments.length-1];Promise.resolve((${fn.toString()})(arguments[0])).then(result=>done({result}),e=>done({error:String(e.stack||e)}));`,args:[arg??null]});if(value.error)throw Error(value.error);return value.result;}
const save=()=>writeFileSync(new URL('reports/'+engine+'-presentation.json',root),JSON.stringify({checkedAt:new Date().toISOString(),browser:engine,version,results},null,2)+'\n');
try{
 if(engine==='safari'){const r=await command('/session',{capabilities:{alwaysMatch:{browserName:'safari'}}});session=r.sessionId;version=r.capabilities.browserVersion;await command('/session/'+session+'/timeouts',{script:90000,pageLoad:60000,implicit:0});await command('/session/'+session+'/url',{url:base+'/'});}
 else{browser=await (engine==='firefox'?firefox:chromium).launch(engine==='chrome'?{channel:'chrome'}:{});version=browser.version();page=await browser.newPage({viewport:{width:1280,height:900}});await page.goto(base+'/');}
 for(const item of pages){const start=performance.now();const row={id:item.id};
 try{Object.assign(row,await evaluate(async item=>{
  location.hash='/'+item.file;
  const wait=async condition=>{const end=Date.now()+120000;while(!condition()){if(Date.now()>end)throw Error('Timed out: '+item.id);await new Promise(r=>setTimeout(r,100));}};
  const titles={'1.1.6':'Conditional Expressions and Predicates','1.1.5':'The Substitution Model for Function Application',notes:'Notes',figures:'List of figures',exercises:'List of exercises',examples:'List of examples',references:'References'};
  await wait(()=>document.querySelector('main h1, main h2, main h3')?.textContent.includes(titles[item.id]));
  const main=document.querySelector('main');
  if(item.id==='1.1.6'){
   await wait(()=>main.querySelector('strong[id="ex-1.4"]'));
   return {labels:['1.1','1.4'].every(n=>main.querySelector('strong[id="ex-'+n+'"]')?.textContent==='Exercise '+n),exerciseHeadings:main.querySelectorAll('h1[data-sicpy-exercise],h2[data-sicpy-exercise],h3[data-sicpy-exercise],h4[data-sicpy-exercise]').length,exerciseTOCLinks:[...main.querySelectorAll('tp-toc a')].filter(a=>/#ex-/.test(a.getAttribute('href')||'')).length};
  }
  if(['notes','figures' ,'exercises','references'].includes(item.id)){
   await wait(()=>main.querySelector('tp-global-listof [role=status]') && !main.querySelector('tp-global-listof').hasAttribute('aria-busy') && !main.querySelector('tp-global-listof [role=status]').textContent.includes('Loading'));
   const global=main.querySelector('tp-global-listof');
   if(item.id!=='references')await wait(()=>global.querySelector('tp-accordion dt[role=button]')); 
   return {status:global.querySelector('[role=status]').textContent,links:global.querySelectorAll('a[data-tp-global-origin]').length,details:global.querySelectorAll('tp-accordion dt[role=button]').length,opened:global.querySelectorAll('tp-accordion dt[aria-expanded=true]').length,definitions:global.querySelectorAll('dl[data-tp-global-definitions] > dt').length};
  }
  if(item.id==='examples'){
   await wait(()=>main.querySelectorAll('tp-accordion dt[role=button]').length>0);
   const source=main.querySelector('a[data-sicpy-source-preview]');source.closest('tp-accordion').openIndexes=[0];source.focus();
   await wait(()=>main.querySelector('tp-tooltip pre code.language-python'));
   return {sources:main.querySelectorAll('a[data-sicpy-source-preview]').length,preview:main.querySelector('tp-tooltip pre code').textContent,details:main.querySelectorAll('tp-accordion dt[role=button]').length};
  }
  await wait(()=>main.querySelector('tp-biblio[ref="STO77"]')); 
  const citation=main.querySelector('tp-ref[href="@STO77"]');
  return {citation:!!citation&&!!main.querySelector('tp-biblio[ref="STO77"]'),noteNumbers:[...main.querySelectorAll('tp-note')].map(n=>n.getAttribute('number')),localLists:main.querySelectorAll('tp-listof').length};
 },item));
 const counts={notes:197,figures:79,exercises:225};
 if(item.id==='1.1.6')row.passed=row.labels&&row.exerciseHeadings===0&&row.exerciseTOCLinks===0;
 else if(item.id in counts)row.passed=row.links===counts[item.id]&&row.details>0&&row.opened===0;
 else if(item.id==='references')row.passed=row.definitions===106;
 else if(item.id==='examples')row.passed=row.sources===412&&!!row.preview&&row.details>0;
 else row.passed=row.citation&&row.noteNumbers.join(',')==='1,2,3'&&row.localLists>=2;
 }catch(error){row.passed=false;row.error=String(error.message||error);}
 row.milliseconds=Math.round(performance.now()-start);results.push(row);save();console.log(JSON.stringify(row));
 }
}finally{if(browser)await browser.close();if(session)await command('/session/'+session,undefined,'DELETE').catch(()=>{});server.closeAllConnections();server.close();}
if(results.some(r=>!r.passed))process.exitCode=1;

import {chromium,firefox} from '@playwright/test';
import {createServer} from 'node:http';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {extname} from 'node:path';
const root=new URL('../',import.meta.url),m=JSON.parse(readFileSync(new URL('manifest.json',root)));
const engine=process.env.SICPJS_BROWSER||'chrome';
const selected=process.env.SICPJS_PAGES?.split(',');
const pages=m.pages.filter(p=>!selected||selected.includes(p.id)).map(p=>({...p,aliases:m.duplicates.filter(a=>a.page===p.file)}));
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
if(selected){try{results.push(...JSON.parse(readFileSync(new URL('reports/'+engine+'-reading.json',root))).results.filter(r=>!selected.includes(r.id)));}catch{}}
if(process.env.SICPJS_RESUME==='1'){try{results.push(...JSON.parse(readFileSync(new URL('reports/'+engine+'-reading.json',root))).results.filter(r=>r.passed));}catch{}}
const save=()=>writeFileSync(new URL('reports/'+engine+'-reading.json',root),JSON.stringify({checkedAt:new Date().toISOString(),browser:engine,version,results},null,2)+'\n');
try{
 if(engine==='safari'){const r=await command('/session',{capabilities:{alwaysMatch:{browserName:'safari'}}});session=r.sessionId;version=r.capabilities.browserVersion;await command('/session/'+session+'/timeouts',{script:90000,pageLoad:60000,implicit:0});await command('/session/'+session+'/url',{url:base+'/'});}
 else{browser=await (engine==='firefox'?firefox:chromium).launch(engine==='chrome'?{channel:'chrome'}:{});version=browser.version();page=await browser.newPage({viewport:{width:1280,height:900}});await page.goto(base+'/');}
 for(const item of pages){if(results.some(r=>r.id===item.id&&r.passed))continue;const start=performance.now();const row={id:item.id};
 try{Object.assign(row,await evaluate(async item=>{
  location.hash='/'+item.file;
  const start=Date.now();let main;
  while(true){
   main=document.querySelector('main');
   const heading=main?.querySelector('h1,h2,h3');
   const normalize=text=>text?.replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ');
   if(normalize(heading?.textContent)?.includes(normalize(item.title)))break;
   if(Date.now()-start>30000)throw Error('Page heading was not rendered: '+item.title+'; '+(main?.textContent||'').slice(0,250));
   await new Promise(r=>setTimeout(r,50));
  }
  // Allow async source and mathematical rendering to settle, without running JavaScript.
  await new Promise(r=>setTimeout(r,1500));
  const images=[...main.querySelectorAll('img')];
  await Promise.all(images.map(img=>img.complete?Promise.resolve():new Promise(resolve=>{img.addEventListener('load',resolve,{once:true});img.addEventListener('error',resolve,{once:true});setTimeout(resolve,5000)})));
  return {notationErrors:[...main.querySelectorAll('pre code')].map(c=>c.textContent).filter(t=>/\\(?:langle|rangle|texttt|ldots|cdots)\b/.test(t)),duplicateErrors:item.aliases.filter(a=>!main.querySelector('[id="example-'+a.id+'"]')||main.querySelector('tp-javascript[id="example-'+a.id+'"]')||!main.querySelector('tp-javascript[id="example-'+a.kept+'"]')).map(a=>a.id),title:main.querySelector('h1,h2,h3')?.textContent,questionSources:[...main.querySelectorAll('tp-javascript-interpreter-question')].map(q=>({src:q.getAttribute('src'),html:q.innerHTML.slice(0,250),source:q.querySelector('dl[data-tp-source]')?.getAttribute('data-tp-source')})),imageSources:images.map(i=>({src:i.getAttribute('src'),base:i.closest('[data-tp-source]')?.getAttribute('data-tp-source')})),characters:main.textContent.length,examples:main.querySelectorAll('tp-javascript').length,questions:main.querySelectorAll('tp-javascript-interpreter-question').length,brokenImages:images.filter(i=>!i.naturalWidth).map(i=>i.getAttribute('src')),error:/The requested page could not be loaded/.test(main.textContent),mathErrors:[...main.querySelectorAll('mjx-merror, [data-mml-node="merror"], tp-math tp-callout')].map(x=>x.textContent)};
 },item));row.passed=!row.error&&row.characters>20&&!row.brokenImages.length&&!row.mathErrors.length&&!row.duplicateErrors.length&&!row.notationErrors.length;
 if(page&&['1.1.1','2.2.4','3.5.3'].includes(item.id)){mkdirSync(new URL('reports/screenshots/',root),{recursive:true});await page.screenshot({path:new URL('reports/screenshots/'+engine+'-'+item.id+'.png',root).pathname});}
 }catch(error){row.passed=false;row.error=String(error.message||error);}
 row.milliseconds=Math.round(performance.now()-start);results.push(row);save();console.log(item.id,row.passed?'PASS':'FAIL',row.error||row.brokenImages||'');
 }
}finally{if(browser)await browser.close();if(session)await command('/session/'+session,undefined,'DELETE').catch(()=>{});server.closeAllConnections();server.close();}
if(results.some(r=>!r.passed))process.exitCode=1;

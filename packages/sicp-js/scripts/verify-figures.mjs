import {chromium,firefox} from '@playwright/test';
import {createServer} from 'node:http';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {extname} from 'node:path';
const root=new URL('../',import.meta.url),m=JSON.parse(readFileSync(new URL('manifest.json',root)));
const engine=process.env.SICPJS_BROWSER||'chrome';
const selected=process.env.SICPJS_PAGES?.split(',');
const pages=m.pages.filter(p=>!selected||selected.includes(p.id)).map(p=>({...p,aliases:m.duplicates.filter(a=>a.page===p.file)}));
const server=createServer((req,res)=>{
 const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\/books\/sicp-js\//,'/');const file=new URL('dist'+(path==='/'?'/index.html':path),root);
 if(!file.href.startsWith(new URL('dist/',root).href)){res.writeHead(403);res.end();return;}
 const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.wasm':'application/wasm','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
 try{res.setHeader('Content-Type',types[extname(file.pathname)]||'text/plain');res.end(readFileSync(file));}catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
let browser,page,session,version;const results=[];const driver=process.env.SAFARI_DRIVER||'http://127.0.0.1:4445';
async function command(path,data,method='POST'){const response=await fetch(driver+path,{method,headers:{'Content-Type':'application/json'},body:data===undefined?undefined:JSON.stringify(data),signal:AbortSignal.timeout(100000)});const json=await response.json();if(json.value?.error)throw Error(json.value.message);return json.value;}
async function evaluate(fn,arg){if(!session)return page.evaluate(fn,arg);const value=await command('/session/'+session+'/execute/async',{script:`const done=arguments[arguments.length-1];Promise.resolve((${fn.toString()})(arguments[0])).then(result=>done({result}),e=>done({error:String(e.stack||e)}));`,args:[arg??null]});if(value.error)throw Error(value.error);return value.result;}
if(selected){try{results.push(...JSON.parse(readFileSync(new URL('reports/'+engine+'-figures.json',root))).results.filter(r=>!selected.includes(r.id)));}catch{}}
if(process.env.SICPJS_RESUME==='1'){try{results.push(...JSON.parse(readFileSync(new URL('reports/'+engine+'-figures.json',root))).results.filter(r=>r.passed));}catch{}}
const save=()=>writeFileSync(new URL('reports/'+engine+'-figures.json',root),JSON.stringify({checkedAt:new Date().toISOString(),browser:engine,version,results},null,2)+'\n');
try{
 if(engine==='safari'){const r=await command('/session',{capabilities:{alwaysMatch:{browserName:'safari'}}});session=r.sessionId;version=r.capabilities.browserVersion;await command('/session/'+session+'/timeouts',{script:90000,pageLoad:60000,implicit:0});await command('/session/'+session+'/url',{url:base+'/'});}
 else{browser=await (engine==='firefox'?firefox:chromium).launch(engine==='chrome'?{channel:'chrome'}:{});version=browser.version();page=await browser.newPage({viewport:{width:1280,height:900}});await page.goto(base+'/');}

 for(const directory of ['/', '/books/sicp-js/']) {
  const url=base+directory+'#/figures.md';
  if(session)await command('/session/'+session+'/url',{url});else await page.goto(url);
  const result=await evaluate(async()=>{
   const start=Date.now();let list;
   while(!(list=document.querySelector('tp-global-listof'))||list.hasAttribute('aria-busy')||!list.querySelector('figure[data-tp-global-figure]')){if(Date.now()-start>90000)throw Error('Global list load timeout');await new Promise(r=>setTimeout(r,50));}
   list.querySelectorAll('details').forEach(d=>d.open=true);
   const images=[...list.querySelectorAll('figure img')];
   await Promise.all(images.map(i=>i.complete?Promise.resolve():new Promise(resolve=>{i.addEventListener('load',resolve,{once:true});i.addEventListener('error',resolve,{once:true});setTimeout(resolve,10000)})));
   const figures=[...list.querySelectorAll('figure[data-tp-global-figure]')];
   const duplicateCaptions=figures.filter(f=>{const caption=f.querySelector('figcaption')?.textContent?.trim();return caption&&f.parentElement.textContent.split(caption).length>2;}).map(f=>f.textContent);
   const broken=images.filter(i=>!i.naturalWidth).map(i=>i.src);
   const first=figures[0];return {figures:figures.length,images:images.length,broken,duplicateCaptions,firstImage:first.querySelector('img')?.src,firstLink:first.querySelector('figcaption a[data-tp-global-origin]')?.getAttribute('href'),firstCaption:first.querySelector('figcaption')?.textContent?.trim()};
  });
  result.passed=result.figures===110&&result.images===98&&!result.broken.length&&!result.duplicateCaptions.length&&result.firstLink?.includes('fig-1.1');result.directory=directory;results.push(result);save();console.log(directory,result);
 }
}finally{if(browser)await browser.close();if(session)await command('/session/'+session,undefined,'DELETE').catch(()=>{});server.closeAllConnections();server.close();}
if(results.some(r=>!r.passed))process.exitCode=1;

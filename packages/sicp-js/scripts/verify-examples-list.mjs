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
if(selected){try{results.push(...JSON.parse(readFileSync(new URL('reports/'+engine+'-examples-list.json',root))).results.filter(r=>!selected.includes(r.id)));}catch{}}
if(process.env.SICPJS_RESUME==='1'){try{results.push(...JSON.parse(readFileSync(new URL('reports/'+engine+'-examples-list.json',root))).results.filter(r=>r.passed));}catch{}}
const save=()=>writeFileSync(new URL('reports/'+engine+'-examples-list.json',root),JSON.stringify({checkedAt:new Date().toISOString(),browser:engine,version,results},null,2)+'\n');
try{
 if(engine==='safari'){const r=await command('/session',{capabilities:{alwaysMatch:{browserName:'safari'}}});session=r.sessionId;version=r.capabilities.browserVersion;await command('/session/'+session+'/timeouts',{script:90000,pageLoad:60000,implicit:0});await command('/session/'+session+'/url',{url:base+'/'});}
 else{browser=await (engine==='firefox'?firefox:chromium).launch(engine==='chrome'?{channel:'chrome'}:{});version=browser.version();page=await browser.newPage({viewport:{width:1280,height:900}});await page.goto(base+'/');}


 const expected=m.examples.filter(e=>e.source).map(e=>({id:e.id,query:e.query,source:e.source}));
 if(session)await command('/session/'+session+'/url',{url:base+'/#/examples.md'});else await page.goto(base+'/#/examples.md');
 const result=await evaluate(async expected=>{
  const start=Date.now();while(document.querySelectorAll('main tp-accordion dd a[data-sicpjs-source-preview]').length<expected.length){if(Date.now()-start>60000)throw Error('Example list loading timeout');await new Promise(r=>setTimeout(r,50));}
  const main=document.querySelector('main');main.querySelectorAll('tp-accordion').forEach(d=>d.open(0));
  const failures=[];
  for(const item of expected){const source=[...main.querySelectorAll('tp-accordion dd a[data-sicpjs-source-preview]')].find(a=>a.textContent===item.source.split('/').at(-1));const li=source?.closest('li');const query=li?.querySelector('code');
   if(!li||query?.textContent!==item.query||!li.closest('dd')||!li.querySelector(`a[href*="example-${item.id}"]`))failures.push({id:item.id,query:query?.textContent,expected:item.query,html:li?.innerHTML});
  }
  const first=[...main.querySelectorAll('tp-accordion')].find(d=>d.querySelector('dt')?.textContent.includes('1.1.1 Expressions'));
  return {entries:expected.length,firstSectionItems:first?.querySelectorAll('li').length,failures,passed:!failures.length&&first?.querySelectorAll('li').length===13};
 },expected);results.push(result);save();console.log(JSON.stringify(result,null,2));
}finally{if(browser)await browser.close();if(session)await command('/session/'+session,undefined,'DELETE').catch(()=>{});server.closeAllConnections();server.close();}
if(results.some(r=>!r.passed))process.exitCode=1;

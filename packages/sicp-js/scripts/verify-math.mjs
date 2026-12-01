import {chromium,firefox} from '@playwright/test';
import {createServer} from 'node:http';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {extname} from 'node:path';
const root=new URL('../',import.meta.url),m=JSON.parse(readFileSync(new URL('manifest.json',root)));
const engine=process.env.SICPJS_BROWSER||'chrome';
const selected=process.env.SICPJS_PAGES?.split(',');
const pages=m.pages.filter(p=>!selected||selected.includes(p.id)).map(p=>({...p,aliases:m.duplicates.filter(a=>a.page===p.file)}));
const server=createServer((req,res)=>{
 if(req.url==='/fixture.html'){res.setHeader('Content-Type','text/html');res.end('<!doctype html><body></body>');return;}
 const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);const file=new URL('dist'+(path==='/'?'/index.html':path),root);
 if(!file.href.startsWith(new URL('dist/',root).href)){res.writeHead(403);res.end();return;}
 const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.wasm':'application/wasm','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
 try{res.setHeader('Content-Type',types[extname(file.pathname)]||'text/plain');res.end(readFileSync(file));}catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
let browser,page,session,version;const results=[];const driver=process.env.SAFARI_DRIVER||'http://127.0.0.1:4445';
async function command(path,data,method='POST'){const response=await fetch(driver+path,{method,headers:{'Content-Type':'application/json'},body:data===undefined?undefined:JSON.stringify(data),signal:AbortSignal.timeout(100000)});const json=await response.json();if(json.value?.error)throw Error(json.value.message);return json.value;}
async function evaluate(fn,arg){if(!session)return page.evaluate(fn,arg);const value=await command('/session/'+session+'/execute/async',{script:`const done=arguments[arguments.length-1];Promise.resolve((${fn.toString()})(arguments[0])).then(result=>done({result}),e=>done({error:String(e.stack||e)}));`,args:[arg??null]});if(value.error)throw Error(value.error);return value.result;}
if(selected){try{results.push(...JSON.parse(readFileSync(new URL('reports/'+engine+'-math.json',root))).results.filter(r=>!selected.includes(r.id)));}catch{}}
if(process.env.SICPJS_RESUME==='1'){try{results.push(...JSON.parse(readFileSync(new URL('reports/'+engine+'-math.json',root))).results.filter(r=>r.passed));}catch{}}
const save=()=>writeFileSync(new URL('reports/'+engine+'-math.json',root),JSON.stringify({checkedAt:new Date().toISOString(),browser:engine,version,results},null,2)+'\n');
try{
 if(engine==='safari'){const r=await command('/session',{capabilities:{alwaysMatch:{browserName:'safari'}}});session=r.sessionId;version=r.capabilities.browserVersion;await command('/session/'+session+'/timeouts',{script:90000,pageLoad:60000,implicit:0});await command('/session/'+session+'/url',{url:base+'/fixture.html'});}
 else{browser=await (engine==='firefox'?firefox:chromium).launch(engine==='chrome'?{channel:'chrome'}:{});version=browser.version();page=await browser.newPage({viewport:{width:1280,height:900}});await page.goto(base+'/fixture.html');}

 const {execFileSync}=await import('node:child_process');
 const formulas=JSON.parse(execFileSync('python3',[new URL('scripts/collect-math.py',root).pathname],{encoding:'utf8'}));
 for(let offset=0;offset<formulas.length;offset+=40){
 const rows=await evaluate(async items=>{
  const {TpMath}=await import('/@tp/tp-components/components/math/math.js');
  const root=document.createElement('div');
  for(const item of items){const math=document.createElement('tp-math');math.setAttribute('value',item.value);if(item.display)math.setAttribute('displaystyle','');root.append(math);}
  await TpMath.prepare(root);
  return [...root.children].map((node,i)=>({...items[i],passed:!!node.querySelector('svg')&&!node.querySelector('tp-callout,[data-mml-node="merror"]'),error:node.querySelector('tp-callout,[data-mml-node="merror"]')?.textContent}));
 },formulas.slice(offset,offset+40));results.push(...rows);save();console.log(offset+rows.length,'/',formulas.length,'failures',results.filter(r=>!r.passed).length);
 }
}finally{if(browser)await browser.close();if(session)await command('/session/'+session,undefined,'DELETE').catch(()=>{});server.closeAllConnections();server.close();}
if(results.some(r=>!r.passed))process.exitCode=1;

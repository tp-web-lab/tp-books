import {chromium,firefox} from '@playwright/test';
import {createServer} from 'node:http';
import fs from 'node:fs';
const root=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,root),'utf8');
const manifest=JSON.parse(read('manifest.json'));const name=process.env.BROWSER||'chrome',ids=process.env.IDS?.split(',');
const items=manifest.examples.filter(x=>x.source&&(!ids||ids.includes(x.id)));
const server=createServer((req,res)=>{const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(path==='/fixture.html'){res.setHeader('Content-Type','text/html');res.end('<!doctype html><html><body></body></html>');return;}const file=new URL(path.startsWith('/docs/')?'public'+path:'dist'+path,root);try{res.setHeader('Content-Type',file.pathname.endsWith('.js')?'text/javascript':file.pathname.endsWith('.css')?'text/css':file.pathname.endsWith('.html')?'text/html':file.pathname.endsWith('.svg')?'image/svg+xml':'text/plain');res.end(fs.readFileSync(file));}catch{res.writeHead(404);res.end();}});await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
let browser,page,session,version;const driver='http://127.0.0.1:4445';
async function command(path,data,method='POST'){const res=await fetch(driver+path,{method,headers:{'Content-Type':'application/json'},body:data===undefined?undefined:JSON.stringify(data),signal:AbortSignal.timeout(120000)});const j=await res.json();if(j.value?.error)throw Error(j.value.message);return j.value;}
async function evaluate(fn,arg){if(!session)return page.evaluate(fn,arg);const v=await command('/session/'+session+'/execute/async',{script:`const done=arguments[arguments.length-1];Promise.resolve((${fn.toString()})(arguments[0])).then(result=>done({result}),e=>done({error:String(e.stack||e)}));`,args:[arg??null]});if(v.error)throw Error(v.error);return v.result;}
const results=ids&&fs.existsSync(new URL('reports/'+name+'.json',root))?JSON.parse(read('reports/'+name+'.json')).results.filter(r=>!ids.includes(r.id)):[];function save(){fs.writeFileSync(new URL('reports/'+name+'.json',root),JSON.stringify({checkedAt:new Date().toISOString(),browser:name,version,method:'Real tp-javascript in simple mode, local src and public run()',results},null,2)+'\n');}
try{
 if(name==='safari'){const s=await command('/session',{capabilities:{alwaysMatch:{browserName:'safari'}}});session=s.sessionId;version=s.capabilities.browserVersion;await command('/session/'+session+'/timeouts',{script:60000,pageLoad:60000,implicit:0});await command('/session/'+session+'/url',{url:origin+'/fixture.html'});}
 else {browser=await(name==='firefox'?firefox:chromium).launch(name==='chrome'?{channel:'chrome'}:{});version=browser.version();page=await browser.newPage();await page.goto(origin+'/fixture.html');}
 for(const item of items){const start=performance.now();let row={id:item.id};try{
 const actual=await evaluate(async item=>{
 await import('/@tp/tp-components/components/javascript/javascript.js');
 document.querySelector('tp-javascript')?.remove();
 const c=document.createElement('tp-javascript');c.setAttribute('mode','simple');c.setAttribute('src','/docs/'+item.source);c.setAttribute('query',item.query);document.body.append(c);
 const start=Date.now();while(!c.querySelector('tp-code-editor')?.getValue()?.trim()){if(Date.now()-start>30000)throw Error('Source loading timeout');await new Promise(r=>setTimeout(r,20));}
 await c.run();return {output:c.querySelector('.tp-interpreter-output')?.textContent||''};
 },item);
 row={...row,...actual,passed:!/(?:ERROR:|Error:|Script error)/.test(actual.output)};
 if(item.result!==undefined&&!/math_random|runtime\(|get_time\(/.test(item.original)){const result=JSON.parse(item.result),expected=typeof result==='string'?result:JSON.stringify(result);const last=Number(actual.output.trim().split('\n').at(-1));row.nativeResultMatches=(typeof result==='number'&&Number.isFinite(last)&&Math.abs(last-result)<=1e-12*Math.max(1,Math.abs(result)))||actual.output.replace(/\s/g,'').endsWith(expected.replace(/\s/g,''));row.passed&&=row.nativeResultMatches;}
 }catch(e){row.passed=false;row.error=String(e);}
 row.ms=Math.round(performance.now()-start);results.push(row);save();console.log(item.id,row.passed?'PASS':'FAIL',row.ms,!row.passed?JSON.stringify(row).slice(-700):'');
 }
}finally{if(browser)await browser.close();if(session)await command('/session/'+session,undefined,'DELETE').catch(()=>{});server.closeAllConnections();server.close();}
if(results.some(x=>!x.passed))process.exitCode=1;

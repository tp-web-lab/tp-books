import {createHash} from 'node:crypto';
import {chromium,firefox} from '@playwright/test';
import {createServer} from 'node:http';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {extname} from 'node:path';
const root=new URL('../',import.meta.url),m=JSON.parse(readFileSync(new URL('manifest.json',root)));
const engine=process.env.SICPY_BROWSER||'chrome';
const selected=process.env.SICPY_PAGES?.split(',');
const catalog=JSON.parse(readFileSync(new URL('reports/index-catalog.json',root)));
const pages=m.pages.filter(p=>catalog.occurrences.some(o=>o.page===p.file)).map(p=>({...p,occurrences:catalog.occurrences.filter(o=>o.page===p.file)}));
pages.push({id:'index',file:'index.md',title:'Index',entries:catalog.entries.length,restored:catalog.restoredCrossReferences,occurrences:catalog.occurrences,crossrefs:catalog.entries.flatMap(e=>[...e.see,...e.seeAlso]).length});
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
const save=()=>writeFileSync(new URL('reports/'+engine+'-index.json',root),JSON.stringify({checkedAt:new Date().toISOString(),catalogHash:createHash('sha256').update(readFileSync(new URL('reports/index-catalog.json',root))).digest('hex'),browser:engine,version,results},null,2)+'\n');
try{
 if(engine==='safari'){const r=await command('/session',{capabilities:{alwaysMatch:{browserName:'safari'}}});session=r.sessionId;version=r.capabilities.browserVersion;await command('/session/'+session+'/timeouts',{script:90000,pageLoad:60000,implicit:0});await command('/session/'+session+'/url',{url:base+'/'});}
 else{browser=await (engine==='firefox'?firefox:chromium).launch(engine==='chrome'?{channel:'chrome'}:{});version=browser.version();page=await browser.newPage({viewport:{width:1280,height:900}});await page.goto(base+'/');}
 for(const item of pages){const start=performance.now();const row={id:item.id};
 try{Object.assign(row,await evaluate(async item=>{
  location.hash='/'+item.file;
  const wait=async(condition,label)=>{const end=Date.now()+120000;while(!condition()){if(Date.now()>end)throw Error('Timed out: '+label);await new Promise(r=>setTimeout(r,70));}};
  const normalize=t=>t?.replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ');
  await wait(()=>normalize(document.querySelector('main h1,main h2,main h3')?.textContent)?.includes(normalize(item.title)),'page heading');
  const main=document.querySelector('main');
  if(item.id!=='index'){
   const refs=()=>[...main.querySelectorAll('tp-ref[id^="index-occ-"]')].filter(e=>!e.closest('[data-tp-reference-output],tp-tooltip'));
   await wait(()=>refs().length>=item.occurrences.length,'occurrences');
   const ids=refs().map(e=>e.id).sort();const expected=item.occurrences.map(e=>e.id).sort();
   const missingDefinitions=refs().filter(e=>!main.querySelector('tp-index[ref="'+e.getAttribute('href').slice(1)+'"]')).map(e=>e.id);
   const leaked=[...main.querySelectorAll('pre,code')].filter(e=>/index-occ-/.test(e.textContent)).length;
   return {occurrences:ids.length,expected:expected.length,anchors:JSON.stringify(ids)===JSON.stringify(expected),missingDefinitions,leaked,passed:JSON.stringify(ids)===JSON.stringify(expected)&&!missingDefinitions.length&&!leaked};
  }
  await wait(()=>main.querySelector('tp-global-listof')&&!main.querySelector('tp-global-listof').hasAttribute('aria-busy')&&main.querySelectorAll('dl[data-tp-global-definitions="index"] dt').length===item.entries,'global index');
  const global=main.querySelector('tp-global-listof');
  const letters=[...global.querySelectorAll('tp-accordion[data-tp-index-letter]')];
  await wait(()=>letters.every(e=>e.querySelector('dt[aria-expanded]')),'letter accordions');
  const closed=letters.every(e=>e.querySelector('dt[aria-expanded]').getAttribute('aria-expanded')==='false');
  const originLinks=[...global.querySelectorAll('a[data-tp-global-occurrence]')];
  const hrefs=originLinks.map(e=>decodeURIComponent(e.getAttribute('href')).split('#/')[1]?.replace(/^docs\//,'')).sort();
  const expected=item.occurrences.map(o=>o.page+'#'+o.id).sort();
  const crossrefs=[...global.querySelectorAll('a[data-tp-global-index-crossref]')];
  const crossTargets=crossrefs.every(e=>!!document.getElementById(e.getAttribute('href').split('#').at(-1)));
  const result={terms:item.entries,letters:letters.map(e=>e.getAttribute('data-tp-index-letter')),closed,links:hrefs.length,allHrefsMatch:JSON.stringify(hrefs)===JSON.stringify(expected),crossrefs:crossrefs.length,crossTargets,navigation:[]};
  const cross=crossrefs.find(link=>{
   const target=document.getElementById(link.getAttribute('href').split('#').at(-1));
   return target?.closest('tp-accordion')!==link.closest('tp-accordion');
  });
  if(!cross)throw Error('No cross-letter reference found');
  const crossTarget=document.getElementById(cross.getAttribute('href').split('#').at(-1));
  cross.closest('tp-accordion').querySelector(':scope > dl > dt').click();cross.click();
  await wait(()=>crossTarget.closest('tp-accordion').querySelector(':scope > dl > dt').getAttribute('aria-expanded')==='true','cross-letter navigation');
  result.crossLetterNavigation=true;
  const sample=[item.occurrences.find(o=>o.context.paragraph&&!o.context.note&&!o.context.exercise),item.occurrences.find(o=>o.context.exercise),item.occurrences.find(o=>o.context.note)];
  for(const o of sample){
   const link=[...document.querySelectorAll('tp-global-listof a[data-tp-global-occurrence]')].find(e=>decodeURIComponent(e.getAttribute('href')).endsWith('#'+o.id));
   if(!link)throw Error('Missing link '+o.id);
   const accordion=link.closest('tp-accordion');accordion.querySelector(':scope > dl > dt').click();
   link.click();
   await wait(()=>document.getElementById(o.id),'origin '+o.id);
   await wait(()=>{
    const source=document.getElementById(o.id);const anchor=[...document.querySelectorAll('[data-tp-global-for]')].find(e=>e.dataset.tpGlobalFor===o.id);
    const note=source?.closest('tp-note');const copy=note?[...document.querySelectorAll('tp-listof [data-tp-note-ref]')].find(e=>e.dataset.tpNoteRef===note.getAttribute('ref')):null;
    const target=copy??anchor??source;const rect=target?.getBoundingClientRect();return rect&&rect.top>=-2&&rect.top<innerHeight;
   },'visible origin '+o.id);
   result.navigation.push({id:o.id,page:o.page,context:o.context,visible:true});
   history.back();
   await wait(()=>location.hash.startsWith('#/index.md')&&document.querySelectorAll('tp-global-listof a[data-tp-global-occurrence]').length===item.occurrences.length,'return to index');
  }
  result.restoredNavigation=[];
  const show=element=>{
   const heading=element.closest('tp-accordion').querySelector(':scope > dl > dt');
   if(heading.getAttribute('aria-expanded')==='false')heading.click();
  };
  for(const restored of item.restored){
   const sourceTitle=(restored.newFrom||restored.from).at(-1);
   const cross=[...document.querySelectorAll('a[data-tp-global-index-crossref]')].find(link=>link.textContent===restored.target&&link.closest('dd')?.previousElementSibling?.querySelector(':scope > a')?.textContent===sourceTitle);
   if(!cross)throw Error('Missing restored cross-reference '+sourceTitle);
   show(cross);const targetId=cross.getAttribute('href').split('#').at(-1);cross.click();
   await wait(()=>document.getElementById(targetId)?.closest('tp-accordion').querySelector(':scope > dl > dt').getAttribute('aria-expanded')==='true','restored target '+sourceTitle);
   const visited=[];
   for(const o of item.occurrences.filter(o=>o.ref===restored.targetRef)){
    const link=[...document.querySelectorAll('tp-global-listof a[data-tp-global-occurrence]')].find(e=>decodeURIComponent(e.getAttribute('href')).endsWith('#'+o.id));
    if(!link)throw Error('Missing restored occurrence '+o.id);
    show(link);link.click();
    await wait(()=>document.getElementById(o.id),'restored occurrence '+o.id);
    await wait(()=>{
     const source=document.getElementById(o.id);const anchor=[...document.querySelectorAll('[data-tp-global-for]')].find(e=>e.dataset.tpGlobalFor===o.id);
     const rect=(anchor??source)?.getBoundingClientRect();return rect&&rect.top>=-2&&rect.top<innerHeight;
    },'visible restored passage '+o.id);
    visited.push({page:o.page,paragraph:o.context.paragraph,id:o.id,visible:true});
    history.back();
    await wait(()=>location.hash.startsWith('#/index.md')&&document.querySelectorAll('tp-global-listof a[data-tp-global-occurrence]').length===item.occurrences.length,'return after restored link');
   }
   result.restoredNavigation.push({source:restored.newFrom||restored.from,target:restored.target,visited});
  }
  result.passed=closed&&letters.length>20&&result.allHrefsMatch&&crossTargets&&crossrefs.length===item.crossrefs&&result.navigation.length===3&&result.restoredNavigation.length===item.restored.length&&result.restoredNavigation.every((r,i)=>r.visited.length===item.restored[i].passages.length);
  return result;
 },item));
 }catch(error){row.passed=false;row.error=String(error.message||error);}
 row.milliseconds=Math.round(performance.now()-start);results.push(row);save();console.log(JSON.stringify(row));
 }
}finally{if(browser)await browser.close();if(session)await command('/session/'+session,undefined,'DELETE').catch(()=>{});server.closeAllConnections();server.close();}
if(results.some(r=>!r.passed))process.exitCode=1;

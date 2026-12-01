import {readFileSync,writeFileSync} from 'node:fs';
import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const root=new URL('../',import.meta.url),pages=JSON.parse(readFileSync(new URL('pages.json',root)));
const browser=await chromium.launch(),page=await browser.newPage();await page.routeWebSocket('**',()=>{});
const results=[];
try{
for(const item of pages){
 const text=readFileSync(new URL('public/docs/'+item.file,root),'utf8');
 const expected=[...text.matchAll(/id="(sicp-exercise-(\d+)-(\d+))"/g)].map(m=>({id:m[1],label:`Exercise ${m[2]}.${m[3]}`}));
 if(!expected.length)continue;
 await page.goto('http://127.0.0.1:4344/#/'+item.file);
 await page.waitForFunction(id=>document.getElementById(id)?.hasAttribute('data-tp-numbering-title'),expected.at(-1).id);
 for(const e of expected){
 const target=page.locator('#'+e.id);
 assert.equal(await target.getAttribute('data-tp-numbering-title'),e.label,e.id);
 if(await target.evaluate(e=>e.localName.endsWith('-question'))){
 await target.locator('[data-tp-question-title]').waitFor({state:'attached'});
 await page.waitForFunction(({id,label})=>document.getElementById(id)?.querySelector('[data-tp-question-title]')?.textContent===label,e);
 }else assert.ok((await target.textContent()).includes(e.label));
 }
 results.push({page:item.file,count:expected.length});
 console.log(item.file,expected.length);
}
assert.equal(results.reduce((n,r)=>n+r.count,0),357);
await page.goto('http://127.0.0.1:4344/#/exercises.md');
await page.waitForFunction(()=>document.querySelectorAll('tp-global-listof a[data-tp-global-origin]').length===357,null,{timeout:120000});
const links=await page.locator('tp-global-listof a[data-tp-global-origin]').evaluateAll(es=>es.map(e=>({label:e.textContent,href:e.getAttribute('href')})));
for(const link of links)assert.match(link.label,/^Exercise \d+\.\d+$/);
writeFileSync(new URL('exercise-numbering-verification.json',root),JSON.stringify({date:new Date().toISOString(),results,links},null,2)+'\n');
console.log('357 exercise numbers, summaries and global links verified.');
}finally{await browser.close();}

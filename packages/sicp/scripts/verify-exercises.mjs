import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {chromium} from '@playwright/test';
const root=new URL('../',import.meta.url),pages=JSON.parse(readFileSync(new URL('pages.json',root)));
const records=JSON.parse(readFileSync(new URL('exercises.json',root)));
const groups=pages.map(page=>({...page,exercises:records.filter(r=>r.page===page.file).map(r=>({number:r.number,id:'sicp-exercise-'+r.number.replace('.','-')}))})).filter(p=>p.exercises.length);
const expected=groups.flatMap(p=>p.exercises.map(e=>({...e,page:p.file})));
const browser=await chromium.launch(),page=await browser.newPage();await page.routeWebSocket('**',()=>{});
const base=process.env.BOOK_URL??'http://127.0.0.1:4340/';
try{
 for(const entry of groups){
  await page.goto(base+'#/'+entry.file);
  await page.waitForFunction(({title,count})=>[...document.querySelectorAll('h1,h2')].some(h=>h.textContent.trim()===title)&&document.querySelectorAll('[data-sicp-exercise]').length===count,{title:entry.title,count:entry.exercises.length});
  const actual=await page.locator('[data-sicp-exercise]').evaluateAll(elements=>elements.map(e=>({id:e.id,title:e.title})));
  assert.deepEqual(actual,entry.exercises.map(e=>({id:e.id,title:'Exercise '+e.number})));
  console.log(entry.file,actual.length,'exercise anchors OK');
 }
 await page.goto(base+'#/exercises.md');
 await page.waitForFunction(()=>{const e=document.querySelector('tp-global-listof');return e&&!e.hasAttribute('aria-busy')&&e.querySelectorAll('a[data-tp-global-origin]').length===357},null,{timeout:120000});
 const actual=await page.locator('tp-global-listof a[data-tp-global-origin]').evaluateAll(elements=>elements.map(e=>({href:e.getAttribute('href'),text:e.textContent})));
 for(let i=0;i<expected.length;i++){assert.equal(actual[i].text,'Exercise '+expected[i].number);assert.ok(decodeURIComponent(actual[i].href).endsWith(expected[i].page+'#'+expected[i].id));}
 assert.equal(await page.locator('tp-global-listof tp-accordion dt').count(),groups.length);
 assert.equal(await page.locator('tp-global-listof tp-accordion dt[aria-expanded="true"]').count(),0);
 await page.locator('tp-global-listof tp-accordion dt').first().click();
 await page.locator('tp-global-listof a[data-tp-global-origin]').first().click();
 await page.locator('#'+expected[0].id).waitFor({state:'visible'});
 await page.waitForFunction(id=>{const e=document.getElementById(id);if(!e)return false;const r=e.getBoundingClientRect();return r.top>=0&&r.top<innerHeight},expected[0].id);
 await page.goBack();await page.waitForFunction(()=>location.hash.startsWith('#/exercises.md'));
 const result={groups:groups.length,links:actual.length,pages:groups.map(p=>({page:p.file,anchors:p.exercises.length})),originLink:true,backHistory:true};
 writeFileSync(new URL('exercises-verification.json',root),JSON.stringify(result,null,2)+'\n');
 console.log('357 numbered links, '+groups.length+' sections; original anchors and browser Back OK');
}finally{await browser.close();}

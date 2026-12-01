import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {chromium} from '@playwright/test';
const root=new URL('../',import.meta.url), pages=JSON.parse(readFileSync(new URL('pages.json',root)));
const browser=await chromium.launch(), page=await browser.newPage();
await page.routeWebSocket('**',()=>{});
const base=process.env.BOOK_URL??'http://127.0.0.1:4340/';
const results=[];
try{
 for(const entry of pages){
 const source=readFileSync(new URL('public/docs/'+entry.file,root),'utf8');
 const expected=[...source.matchAll(/tp-note \{ref="([^"]+)" number="(\d+)"/g)].map(m=>({ref:m[1],number:Number(m[2])}));
 if(!expected.length)continue;
 await page.goto(base+'#/'+entry.file);
 await page.waitForFunction(({n,title})=>[...document.querySelectorAll('h1,h2')].some(e=>e.textContent.trim()===title)&&document.querySelectorAll('tp-listof[selector="tp-note"] .tp-listof-notes > li').length===n,{n:expected.length,title:entry.title});
 const state=await page.evaluate(()=>({
 numbers:[...document.querySelectorAll('tp-listof[selector="tp-note"] .tp-listof-notes > li')].map(e=>e.value),
 refs:[...document.querySelectorAll('tp-ref[href^="^"]')].filter(e=>!e.closest('tp-tooltip,tp-note,tp-listof')).map(e=>({ref:e.getAttribute('href').slice(1),label:e.querySelector('tp-button')?.textContent,content:!!e.querySelector('tp-tooltip')?.textContent.trim()}))
 }));
 assert.deepEqual(state.numbers,expected.map(e=>e.number));
 assert.equal(state.refs.length,expected.length);
 for(const ref of state.refs){assert.equal(ref.label,'['+expected.find(e=>e.ref===ref.ref).number+']');assert.ok(ref.content);}
 await page.locator('tp-ref[href^="^"] button').first().hover();
 await page.locator('tp-ref[href^="^"] tp-tooltip[open]').first().waitFor({state:'visible'});
 results.push({page:entry.file,count:expected.length,numbers:state.numbers,tooltip:true});console.log(entry.file,expected.length,'notes OK');
 }
 await page.goto(base+'#/notes.md');
 await page.waitForFunction(()=>{const e=document.querySelector('tp-global-listof');return e&&!e.hasAttribute('aria-busy')&&e.querySelectorAll('tp-accordion dt').length>0},null,{timeout:120000});
 const global=await page.evaluate(()=>({groups:document.querySelectorAll('tp-global-listof tp-accordion dt').length,open:document.querySelectorAll('tp-global-listof tp-accordion dt[aria-expanded="true"]').length,links:[...document.querySelectorAll('tp-global-listof a[data-tp-global-origin]')].map(e=>({text:e.textContent,href:e.getAttribute('href')})),text:document.querySelector('tp-global-listof')?.textContent}));
 assert.equal(global.groups,results.length);assert.equal(global.open,0);assert.equal(global.links.length,338);
 const globalNumbers=await page.locator('tp-global-listof li:has(> a[data-tp-global-origin])').evaluateAll(items=>items.map(e=>e.value));
 assert.deepEqual(globalNumbers,results.flatMap(e=>e.numbers));
 await page.locator('tp-global-listof tp-accordion dt').first().click();
 await page.locator('tp-global-listof a[data-tp-global-origin]').first().click();
 await page.waitForFunction(()=>!location.hash.startsWith('#/notes.md'));
 await page.goBack();await page.waitForFunction(()=>location.hash.startsWith('#/notes.md'));
 delete global.text;
 writeFileSync(new URL('notes-verification.json',root),JSON.stringify({pages:results,global,originLink:true,backHistory:true},null,2)+'\n');
 console.log('338 global notes; links and Back OK');
}finally{await browser.close();}

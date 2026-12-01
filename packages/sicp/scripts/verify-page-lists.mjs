import {chromium} from '@playwright/test';import {readFileSync,writeFileSync} from 'node:fs';import assert from 'node:assert/strict';import {expandExerciseSources} from './exercise-files.mjs';
const root=new URL('../',import.meta.url),pages=JSON.parse(readFileSync(new URL('pages.json',root)));const browser=await chromium.launch();const page=await browser.newPage();await page.routeWebSocket('**',()=>{});const results=[];
try{for(const entry of pages){
 const text=expandExerciseSources(readFileSync(new URL('public/docs/'+entry.file,root),'utf8').split('<!-- tp-local-lists:start -->')[0],root);
 const expected={figures:[...text.matchAll(/:::::::: figure \{[^\n]*data-sicp-figure/g)].length,examples:[...text.matchAll(/::: tp-scheme \{[^\n]*id="example-/g)].length,exercises:[...text.matchAll(/data-sicp-exercise/g)].length};
 await page.goto((process.env.BOOK_URL||'http://127.0.0.1:4343/')+'#/'+entry.file);
 await page.waitForFunction(({expected,title})=>{
  if(![...document.querySelectorAll('h1,h2')].some(h=>h.textContent.trim()===title))return false;
  const selectors={figures:'figure[data-sicp-figure]',examples:'tp-scheme[id^="example-"]',exercises:'[data-sicp-exercise]'};
  return Object.entries(expected).every(([key,count])=>{const list=[...document.querySelectorAll('tp-listof')].find(e=>e.getAttribute('selector')===selectors[key]);return count?list?.querySelectorAll('a').length===count:!list;});
 },{expected,title:entry.title},{timeout:120000});
 assert.equal(await page.locator('tp-toc[position="end"][expand-all]').count(),1);
 const links=await page.locator('tp-listof:not([selector="tp-note"]):not([selector="tp-biblio"]) a').evaluateAll(a=>a.map(e=>({label:e.textContent,target:!!document.getElementById(decodeURIComponent(e.hash.split('#').at(-1)))})));
 assert.ok(links.every(a=>a.label.trim()&&a.target),entry.file+' links '+JSON.stringify(links.filter(a=>!a.target))); 
 results.push({page:entry.file,...expected});console.log(entry.file,expected);
}writeFileSync(new URL('page-lists-verification.json',root),JSON.stringify(results,null,2)+'\n');}finally{await browser.close();}

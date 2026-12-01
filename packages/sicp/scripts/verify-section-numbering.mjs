import {chromium} from '@playwright/test';
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const root=new URL('../',import.meta.url),records=JSON.parse(readFileSync(new URL('section-headings.json',root)));
const base=process.env.BOOK_URL||'http://127.0.0.1:4344/';
const browser=await chromium.launch(),page=await browser.newPage();await page.routeWebSocket('**',()=>{});
const results=[];
try{
 for(const file of [...new Set(records.map(r=>r.page))]){
  const expected=records.filter(r=>r.page===file);
  await page.goto(base+'#/'+file);
  await page.waitForFunction(id=>document.getElementById(id)?.querySelector('[data-section-number]'),expected[0].id);
  const actual=await page.evaluate(expected=>expected.map(r=>{
   const heading=document.getElementById(r.id);if(!heading)return {missing:r.id};
   const clone=heading.cloneNode(true);clone.querySelectorAll('tp-ref,tp-tooltip').forEach(e=>e.remove());
   return {id:heading.id,title:clone.textContent.trim(),number:heading.querySelector('[data-section-number]')?.textContent.trim(),toc:[...document.querySelectorAll('tp-toc a')].some(a=>a.getAttribute('href')?.endsWith('#'+r.id)||decodeURIComponent(a.getAttribute('href')||'').endsWith('#'+r.id))};
  }),expected);
  for(let i=0;i<expected.length;i++){
   assert.equal(actual[i].title,expected[i].title,expected[i].number);
   assert.equal(actual[i].number,expected[i].number);
   assert.ok(actual[i].toc,'Missing TOC link '+expected[i].id);
  }
  const extras=await page.locator('h1.unnumbered [data-section-number],h2.unnumbered [data-section-number],h3.unnumbered [data-section-number],h4.unnumbered [data-section-number]').count();assert.equal(extras,0);
  results.push({page:file,headings:actual});console.log(file,actual.length,'headings checked');
 }
 writeFileSync(new URL('section-numbering-verification.json',root),JSON.stringify({date:new Date().toISOString(),base,results},null,2)+'\n');
}finally{await browser.close();}

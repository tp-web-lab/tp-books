import {readFileSync,writeFileSync} from 'node:fs';
import {expandExerciseSources} from './exercise-files.mjs';
import assert from 'node:assert/strict';
import {chromium} from '@playwright/test';
const root=new URL('../',import.meta.url),pages=JSON.parse(readFileSync(new URL('pages.json',root)));
const expected=pages.flatMap(page=>[...expandExerciseSources(readFileSync(new URL('public/docs/'+page.file,root),'utf8'),root).matchAll(/:::::::: figure \{id="([^"]+)" data-sicp-figure\}/g)].map(m=>({page:page.file,id:m[1]})));
const browser=await chromium.launch(),page=await browser.newPage();await page.routeWebSocket('**',()=>{});
const base=process.env.BOOK_URL??'http://127.0.0.1:4340/';
try{
 await page.goto(base+'#/figures.md');
 await page.waitForFunction(()=>{const e=document.querySelector('tp-global-listof');return e&&!e.hasAttribute('aria-busy')&&e.querySelectorAll('a[data-tp-global-origin]').length===95},null,{timeout:120000});
 const result=await page.evaluate(()=>({
  groups:document.querySelectorAll('tp-global-listof tp-accordion dt').length,
  open:document.querySelectorAll('tp-global-listof tp-accordion dt[aria-expanded="true"]').length,
  links:[...document.querySelectorAll('tp-global-listof a[data-tp-global-origin]')].map(e=>e.getAttribute('href')),
  captions:[...document.querySelectorAll('tp-global-listof figure[data-tp-global-figure] > figcaption')].map(e=>e.textContent),
  images:document.querySelectorAll('tp-global-listof figure img').length,
  failed:document.querySelector('tp-global-listof [role="status"]')?.textContent??''
 }));
 assert.equal(result.groups,new Set(expected.map(e=>e.page)).size);assert.equal(result.open,0);assert.equal(result.failed,'');assert.equal(result.captions.length,95);
 for(let i=0;i<95;i++){
  const number=expected[i].id.match(/^sicp-figure-(\d+)-(\d+)/).slice(1).join('.');
  assert.ok(result.captions[i].trim().startsWith('Figure '+number+'.'), result.captions[i]);
  assert.equal((result.captions[i].match(/Figure \d+\.\d+\./g)||[]).length,1);
 }
 for(let i=0;i<95;i++)assert.ok(decodeURIComponent(result.links[i]).endsWith(expected[i].page+'#'+expected[i].id));
 for(const heading of await page.locator('tp-global-listof tp-accordion dt').all())await heading.click();
 await page.locator('tp-global-listof img').evaluateAll(images=>images.forEach(image=>image.loading='eager'));
 await page.waitForFunction(()=>[...document.querySelectorAll('tp-global-listof img')].every(e=>e.complete&&e.naturalWidth>0)).catch(async error=>{console.log(await page.locator('tp-global-listof img').evaluateAll(images=>images.filter(e=>!e.complete||!e.naturalWidth).map(e=>({src:e.src,html:e.outerHTML}))));throw error;});
 const first=page.locator('tp-global-listof a[data-tp-global-origin]').first();await first.click();
 await page.waitForFunction(id=>!!document.getElementById(id),expected[0].id);
 await page.locator('#'+expected[0].id).waitFor({state:'visible'});
 await page.goBack();await page.waitForFunction(()=>location.hash.startsWith('#/figures.md'));
 await page.goto(base+'#/21-3-5-streams.md#sicp-figure-3-35');
 await page.locator('#sicp-figure-3-35').waitFor({state:'visible'});
 await page.waitForFunction(()=>document.querySelector('#sicp-figure-3-35 img')?.naturalWidth>0);
 writeFileSync(new URL('figures-verification.json',root),JSON.stringify({...result,originLink:true,backHistory:true,externalExerciseFigure:true},null,2)+'\n');
 console.log(result.groups+' sections, 95 figures, '+result.images+' loaded images; original links and Back OK');
}finally{await browser.close();}

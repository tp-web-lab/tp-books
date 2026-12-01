import {readFileSync,writeFileSync} from 'node:fs';import assert from 'node:assert/strict';import {chromium} from '@playwright/test';
const root=new URL('../',import.meta.url),read=name=>JSON.parse(readFileSync(new URL(name,root)));
const catalog=read('index-catalog.json'),pages=read('pages.json');const base=process.env.BOOK_URL??'http://127.0.0.1:4340/';
const browser=await chromium.launch(),page=await browser.newPage();await page.routeWebSocket('**',()=>{});const results=[];
try{
 for(const entry of pages){
  const expected=catalog.occurrences.filter(o=>o.page===entry.file);if(!expected.length)continue;
  await page.goto(base+'#/'+entry.file);
  await page.waitForFunction(({title,count})=>[...document.querySelectorAll('h1,h2')].some(e=>e.textContent.trim()===title)&&[...document.querySelectorAll('tp-ref[id^="index-occ-"]')].filter(e=>!e.closest('[data-tp-reference-output],tp-tooltip')).length===count,{title:entry.title,count:expected.length},{timeout:60000});
  const state=await page.evaluate(()=>({
   refs:[...document.querySelectorAll('tp-ref[id^="index-occ-"]')].filter(e=>!e.closest('[data-tp-reference-output],tp-tooltip')).map(e=>({id:e.id,ref:e.getAttribute('href').slice(1),silent:e.hasAttribute('silent')})),
   definitions:[...document.querySelectorAll('tp-index')].filter(e=>!e.closest('[data-tp-reference-output],tp-tooltip')).map(e=>e.getAttribute('ref')),
   leaked:[...document.querySelectorAll('pre,code,tp-scheme script')].filter(e=>e.textContent.includes('index-occ-')).length
  }));
  assert.equal(state.leaked,0);assert.deepEqual(state.refs.map(r=>r.id).sort(),expected.map(e=>e.id).sort());
  for(const ref of state.refs){assert.ok(ref.silent);assert.ok(state.definitions.includes(ref.ref));}
  results.push({page:entry.file,occurrences:expected.length});console.log(entry.file,expected.length,'index occurrences OK');
 }
 await page.goto(base+'#/index.md');
 await page.waitForFunction(count=>{const e=document.querySelector('tp-global-listof');return e&&!e.hasAttribute('aria-busy')&&e.querySelectorAll('dl[data-tp-global-definitions="index"] dt').length===count},catalog.entries.length,{timeout:180000});
 const state=await page.evaluate(()=>({
  terms:document.querySelectorAll('tp-global-listof dl[data-tp-global-definitions="index"] dt').length,
  letters:[...document.querySelectorAll('tp-global-listof tp-accordion[data-tp-index-letter]')].map(e=>({letter:e.getAttribute('data-tp-index-letter'),open:e.querySelector(':scope > dl > dt')?.getAttribute('aria-expanded')})),
  roots:document.querySelectorAll('tp-global-listof dl[data-tp-global-definitions="index"] > dt').length,
  links:[...document.querySelectorAll('tp-global-listof a[data-tp-global-occurrence]')].map(e=>e.getAttribute('href')),
  crossrefs:[...document.querySelectorAll('tp-global-listof a[data-tp-global-index-crossref]')].map(e=>({label:e.textContent,href:e.getAttribute('href'),target:!!document.getElementById(e.getAttribute('href').split('#').at(-1))})),
  failed:document.querySelector('tp-global-listof [role="status"]')?.textContent??''
 }));
 assert.equal(state.failed,'');assert.ok(state.letters.length>20);assert.ok(state.letters.every(e=>e.open==='false'));
assert.equal(state.roots,catalog.entries.filter(e=>!e.parent).length);
 assert.equal(state.links.length,catalog.occurrences.length);
 const expectedLinks=catalog.occurrences.map(o=>o.page+'#'+o.id).sort();assert.deepEqual(state.links.map(h=>decodeURIComponent(h).split('#/')[1].replace(/^docs\//,'')).sort(),expectedLinks);
 const expectedLabels=catalog.entries.flatMap(e=>[...e.see,...e.seeAlso].filter(t=>t.ref).map(t=>t.label)).sort();assert.deepEqual(state.crossrefs.map(r=>r.label).sort(),expectedLabels);assert.ok(state.crossrefs.every(r=>r.target));
 const crossLetter=await page.locator('tp-global-listof a[data-tp-global-index-crossref]').evaluateAll(links=>links.findIndex(link=>{
  const target=document.getElementById(link.getAttribute('href').split('#').at(-1));
  return target?.closest('tp-accordion')!==link.closest('tp-accordion');
 }));
 assert.ok(crossLetter>=0);
 const crossLink=page.locator('tp-global-listof a[data-tp-global-index-crossref]').nth(crossLetter);
 await crossLink.evaluate(el=>{const heading=el.closest('tp-accordion').querySelector(':scope > dl > dt');if(heading.getAttribute('aria-expanded')==='false')heading.click();});
 const targetId=(await crossLink.getAttribute('href')).split('#').at(-1);
 await crossLink.click();
 assert.equal(await page.evaluate(id=>document.getElementById(id).closest('tp-accordion').querySelector(':scope > dl > dt').getAttribute('aria-expanded'),targetId),'true');
 for(const occurrence of [catalog.occurrences.find(o=>!o.contexts.includes('FOOTNOTE')),catalog.occurrences.find(o=>o.contexts.includes('FOOTNOTE'))]){
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  const selector='tp-global-listof a[data-tp-global-occurrence]';
  const link=page.locator(selector).filter({hasText:/.*/});
  const index=await page.locator(selector).evaluateAll((links,id)=>links.findIndex(e=>decodeURIComponent(e.getAttribute('href')).endsWith('#'+id)),occurrence.id);
  await link.nth(index).evaluate(el=>{const heading=el.closest('tp-accordion').querySelector(':scope > dl > dt');if(heading.getAttribute('aria-expanded')==='false')heading.click();});
  await link.nth(index).click();await page.waitForFunction(id=>!!document.getElementById(id),occurrence.id);
  await page.waitForTimeout(1500);
  await page.waitForFunction(id=>{const source=document.getElementById(id);const anchor=[...document.querySelectorAll('[data-tp-global-for]')].find(e=>e.dataset.tpGlobalFor===id);const note=source.closest('tp-note');const copy=note?[...document.querySelectorAll('tp-listof [data-tp-note-ref]')].find(e=>e.dataset.tpNoteRef===note.getAttribute('ref')):null;const target=copy??anchor??source;const rect=target.getBoundingClientRect();return rect.top>=0&&rect.top<innerHeight;},occurrence.id,{timeout:30000});
  await page.goBack();await page.waitForFunction(()=>location.hash.startsWith('#/index.md'));
  // Start the next independent destination check after a fresh index load.
  await page.reload();
  await page.waitForFunction(count=>{const e=document.querySelector('tp-global-listof');return e&&!e.hasAttribute('aria-busy')&&e.querySelectorAll('a[data-tp-global-occurrence]').length===count},catalog.occurrences.length,{timeout:180000});
 }
 writeFileSync(new URL('index-verification.json',root),JSON.stringify({pages:results,terms:state.terms,roots:state.roots,letters:state.letters.map(e=>e.letter),occurrences:state.links.length,crossrefs:state.crossrefs.length,crossLetterNavigation:true,originLinks:true,noteLink:true,backHistory:true},null,2)+'\n');console.log('Index complete',state.terms,'terms,',state.links.length,'occurrences,',state.crossrefs.length,'cross-references');
}finally{await browser.close();}

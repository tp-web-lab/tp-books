import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const manifest=JSON.parse(read('manifest.json'));
test('SICPy reading apparatus preserves every example, exercise and local note number',()=>{
 const report=JSON.parse(read('reports/presentation.json'));
 assert.deepEqual(report.counts,{notes:197,figures:79,exercises:225,examples:412,feedbacks:160});
 assert.deepEqual(report.unresolvedCitations,[]);
 for(const p of manifest.pages){
  const text=read('public/docs/'+p.file);
  for(const kind of ['Notes','References','Figures','Examples','Exercises']) {
   const selector={Notes:'::: tp-note',References:'href="@',Figures:'data-sicpy-figure',Examples:'<tp-python id="example-',Exercises:'data-sicpy-exercise'}[kind];
   if(text.includes(selector))assert.ok(text.includes(`${kind} on this page {.unnumbered}`),p.file+': '+kind);
  }
  for(const [,local,number] of text.matchAll(/::: tp-note \{ref="note-[^"]+-(\d+)" number="(\d+)"/g))assert.equal(local,number);
 }
 for(const ex of manifest.exercises){
  const text=read('public/docs/'+ex.page);
  assert.match(text,new RegExp(`(?:id="ex-${ex.number}"[^>]*data-sicpy-exercise|#ex-${ex.number} data-sicpy-exercise)`));
 }
 const examples=read('public/docs/examples.md');
 assert.equal((examples.match(/data-sicpy-source-preview/g)||[]).length,412);
 assert.doesNotMatch(examples,/tp-accordion[^\n]*\bopen/);
 for(const name of ['notes','figures','exercises'])assert.match(read(`public/docs/${name}.md`),/tp-global-listof/);
 assert.match(read('public/docs/references.md'),/selector="tp-biblio" merge/);
});

test('Reasoning exercises are labels, never numbered sections or TOC headings',()=>{
 const reading=manifest.exercises.filter(e=>!e.programming);
 assert.equal(reading.length,65);
 for(const ex of reading){
  const text=read('public/docs/'+ex.page);
  assert.ok(text.includes(`<strong id="ex-${ex.number}" data-sicpy-exercise title="Exercise ${ex.number}">Exercise ${ex.number}</strong>`));
  assert.doesNotMatch(text,/^#{1,6} Exercise /m);
 }
});

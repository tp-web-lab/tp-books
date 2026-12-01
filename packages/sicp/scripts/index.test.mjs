import {expandExerciseSources} from "./exercise-files.mjs";
import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {buildIndexCatalog} from './index-catalog.mjs';
const root=new URL('../',import.meta.url),read=name=>expandExerciseSources(readFileSync(new URL(name,root),'utf8'),root),json=name=>JSON.parse(read(name));
const records=json('index-records.json'),catalog=json('index-catalog.json'),pages=json('pages.json');
test('The original index metadata is completely represented',()=>{
 assert.equal(records.length,3704);assert.equal(catalog.entries.length,3015);assert.equal(catalog.occurrences.length,3551);
 assert.equal(records.filter(r=>r.offset===undefined).length,153);
 assert.deepEqual(buildIndexCatalog(records).entries,catalog.entries);
 assert.equal(new Set(catalog.occurrences.map(o=>o.id)).size,3551);
 const entries=new Set(catalog.entries.map(e=>e.ref));
 for(const e of catalog.entries){if(e.parent)assert.ok(entries.has(e.parent));for(const t of [...e.see,...e.seeAlso])if(t.ref)assert.ok(entries.has(t.ref));}
 assert.equal(catalog.unresolved.length,18);assert.equal(catalog.resolvedAliases.length,23);
});
test('Every occurrence has one silent source marker and a local definition',()=>{
 let count=0;
 for(const page of pages){const text=read('public/docs/'+page.file),occurrences=catalog.occurrences.filter(o=>o.page===page.file);
  for(const occurrence of occurrences){assert.equal(text.split('id="'+occurrence.id+'"').length-1,1,occurrence.id);assert.ok(text.includes('href="!'+occurrence.ref+'" silent id="'+occurrence.id+'"'));assert.ok(text.includes('tp-index {ref="'+occurrence.ref+'"'));}
  count+=occurrences.length;
  for(const code of [...text.matchAll(/^```[^\n]*\n[\s\S]*?^```[ \t]*$/gm),...text.matchAll(/^([> ]*):::: script[^\n]*\n[\s\S]*?^\1::::[ \t]*$/gm)])assert.ok(!code[0].includes('id="index-occ-'),page.file);
 }
 assert.equal(count,3551);assert.match(read('public/docs/index.md'),/tp-global-listof \{selector="tp-index" merge group-by="letter"\}/);
 assert.match(read('public/docs/sidebar.md'),/\[Index\]\(index.md\)/);
});
test('Index labels are independently checked against the original PDF',()=>{
 const check=json('index-source-verification.json');assert.equal(check.pdfSha256,json('source/reference.json').sha256);
 assert.equal(check.labels,2569);assert.equal(check.matched,2568);assert.deepEqual(check.unreviewed,[]);assert.equal(check.exceptions[0].label,'naming (with define)');
});

test('Markdown cross-reference attributes contain valid JSON rather than HTML-encoded quotes',()=>{
 let count=0;
 for(const file of [...pages.map(p=>p.file),'index.md'])for(const match of read('public/docs/'+file).matchAll(/(?:see|see-also)='([^']*)'/g)){
  const targets=JSON.parse(match[1]);assert.ok(targets.length);for(const target of targets){assert.equal(typeof target.ref,'string');assert.equal(typeof target.label,'string');assert.ok(!target.label.includes('&quot;'));}count++;
 }
 assert.ok(count>=153);
});

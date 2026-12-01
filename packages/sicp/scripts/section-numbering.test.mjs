import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {restoreSectionLabels} from './section-numbering.mjs';
const root=new URL('../',import.meta.url);
const headings=JSON.parse(readFileSync(new URL('section-headings.json',root)));
test('All original numbered headings use page counters and retain explicit anchors',()=>{
 assert.equal(headings.length,130);
 for(const page of [...new Set(headings.map(h=>h.page))]){
  const source=readFileSync(new URL('public/docs/'+page,root),'utf8');
  const expected=headings.filter(h=>h.page===page);
  assert.ok(source.includes('start: ['+expected[0].number.split('.').join(', ')+']'),page);
  assert.ok(source.includes('maxLevel: '+Math.max(...expected.map(h=>h.level))),page);
  assert.doesNotMatch(source,/^#{1,6} \d+(?:\.\d+)* /m,page);
  for(const h of expected)assert.ok(source.includes('{#'+h.id+'}'),h.id);
  const restored=restoreSectionLabels(source);
  assert.equal([...restored.matchAll(/^#{1,6} \d+(?:\.\d+)* /gm)].length,expected.length);
 }
});
test('Added local-list headings remain unnumbered',()=>{
 for(const page of [...new Set(headings.map(h=>h.page))]){
  const source=readFileSync(new URL('public/docs/'+page,root),'utf8');
  for(const line of source.matchAll(/^## .*on this page.*$/gm))assert.ok(line[0].endsWith('{.unnumbered}'),page+': '+line[0]);
 }
});

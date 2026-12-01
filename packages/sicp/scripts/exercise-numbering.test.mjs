import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const root=new URL('../',import.meta.url);
test('All SICP exercises use automatic counters without changing original anchors',()=>{
 const pages=JSON.parse(readFileSync(new URL('pages.json',root)));
 let total=0;
 for(const page of pages){
 const text=readFileSync(new URL('public/docs/'+page.file,root),'utf8');
 const matches=[...text.matchAll(/id="sicp-exercise-(\d+)-(\d+)" data-sicp-exercise data-numbering="exercise"(?: data-number="(\d+)")?/g)];
 if(!matches.length)continue;
 assert.match(text,/exerciseNumbering:\n  enabled: true/);
 let next=Number(text.match(/exerciseNumbering:\n  enabled: true\n  start: (\d+)/)[1]);
 const prefix=text.match(/exerciseNumbering:[\s\S]*?prefix: "(\d+)\."/)[1];
 for(const m of matches){if(m[3])next=Number(m[3]);assert.equal(`${prefix}.${next++}`,`${m[1]}.${m[2]}`);total++;}
 assert.doesNotMatch(text,/:strong:`Exercise \d+\.\d+\.`/);
 assert.doesNotMatch(text,/title="Exercise \d+\.\d+"/);
 }
 assert.equal(total,357);
});

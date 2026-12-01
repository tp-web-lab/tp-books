import test from 'node:test';
import {compareExpected} from './compare.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
for(const prefix of ['arithmetic','short']) {
const selection=JSON.parse(readFileSync(new URL('./'+prefix+'-tracers.json',import.meta.url))); 
for(const book of ['sicp','sicp-py'])test(`${book}: ${prefix} trace buttons are backed by current three-browser verification`,()=>{
 const root=new URL(`../../${book}/`,import.meta.url),read=path=>readFileSync(new URL(path,root),'utf8');
 const examples=JSON.parse(read(book==='sicp'?'examples.json':'manifest.json'));
 const list=Array.isArray(examples)?examples:examples.examples;
 const chosen=selection[book];assert.equal(new Set(chosen.map(x=>x.id)).size,chosen.length);
 for(const c of chosen){
  const item=list.find(x=>x.id===c.id);assert.ok(item,c.id);
  const source=book==='sicp'?`examples/${item.id}.scm`:item.source;
  const hash=createHash('sha256').update(read('public/docs/'+source)).digest('hex');
  for(const browser of ['chrome','firefox','safari']){
   const report=JSON.parse(read(`reports/${prefix}-tracer-${browser}.json`));
   const row=report.results.find(x=>x.id===c.id);assert.ok(row?.passed&&row.published&&!report.probe,`${browser} ${c.id}`);
   assert.equal(row.sourceHash,hash);assert.equal(row.query,item.query);
   assert.ok(row.replayUnchanged&&row.sourceHighlights&&row.previousNext&&row.lightDark);
   if(c.values)assert.deepEqual(row.expressionValues,c.values);
   if(book==='sicp-py'&&prefix==='short') {
    const native=JSON.parse(read('reports/native.json')).find(x=>x.kind==='example'&&x.id===c.id&&x.sourceHash===hash);
    assert.ok(native);
    assert.equal((row.output||'').trim(),(native.stdout||'').trim());
    const expected=row.value!=="None"&&native.value==="None"&&native.stdout?.trim()?native.stdout.trim():native.display??native.value;
    assert.ok(compareExpected(row.value,expected).passed,`${browser} ${c.id} independent CPython`);
   }
  }
 }
});

}

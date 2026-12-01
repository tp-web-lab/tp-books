import {createHash} from 'node:crypto';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {expandExerciseSources} from './exercise-files.mjs';
import {supportsTracer} from './tracer-candidates.mjs';
const root=new URL('../',import.meta.url);
const examples=JSON.parse(readFileSync(new URL('examples.json',root)));
test('Only verified complete SICP traces are enabled, including examples inside exercises',()=>{
 let enabled=0;
 for(const item of examples){
  const page=expandExerciseSources(readFileSync(new URL('public/docs/'+item.page,root),'utf8'),root);
  const attributes=page.match(new RegExp('::: tp-scheme \\{[^\\n]*id="'+item.id+'"[^\\n]*'))?.[0];
  assert.ok(attributes,item.id);
  assert.equal(/\stracer(?:\s|\})/.test(attributes),supportsTracer(item),item.id);
  if(supportsTracer(item))enabled++;
 }
 assert.ok(enabled>0);assert.ok(enabled<examples.length);
});
test('Changing a verified source invalidates its tracing eligibility',()=>{
 const example=examples.find(supportsTracer);
 assert.equal(supportsTracer({...example,program:example.program+'\n(display "changed")'}),false);
});

test('The four additional Scheme traces retain current three-browser evidence, including the expected contradiction',()=>{
 for(const id of ['example-036','example-082','example-093','example-095']) {
  const item=examples.find(x=>x.id===id);
  assert.ok(supportsTracer(item),id);
  for(const browser of ['chrome','firefox','safari']) {
   const report=JSON.parse(readFileSync(new URL(`reports/additional-tracer-${browser}.json`,root),'utf8'));
   const row=report.results.find(x=>x.id===id);
   assert.ok(row?.passed&&row.published&&!report.probe,`${browser} ${id}`);
   assert.equal(row.query,item.query);
   assert.equal(row.sourceHash,createHash('sha256').update(readFileSync(new URL(`public/docs/examples/${id}.scm`,root))).digest('hex'));
   assert.ok(row.replayUnchanged&&row.sourceHighlights&&row.previousNext&&row.lightDark);
   assert.ok(!row.events.includes('instruction_limit_reached'));
   if(id==='example-082') {
    assert.equal(row.comparison.status,'expected-error');
    assert.equal(row.error,'Contradiction');
    assert.match(row.output,/Contradiction \(77 212\)/);
    assert.equal(row.events.at(-1),'exception');
   } else assert.ok(!row.events.some(event=>/exception|limit/.test(event)));
  }
 }
});

test('Trace comparison uses the explicit query output boundary, never an arbitrary suffix', async()=>{
 const {compareResult}=await import('./compare-results.mjs');
 const item=examples.find(x=>x.id==='example-083');
 const prefix='Probe: Celsius temp = 25\nProbe: Fahrenheit temp = 77\n';
 assert.equal(compareResult(item,{actual:prefix+item.expected,queryOutput:item.expected}).status,'passed');
 assert.equal(compareResult(item,{actual:prefix+item.expected}).status,'different');
 assert.equal(compareResult(item,{actual:prefix+item.expected,queryOutput:'wrong\n'+item.expected}).status,'different');
});

test('Long Scheme traces retain all seven verified results in compact replayable files', async()=>{
 const {compareResult}=await import('./compare-results.mjs');
 for(const id of ['example-078','example-079','example-083','example-084','example-094','example-096','example-097']) {
  const item=examples.find(x=>x.id===id);
  assert.ok(supportsTracer(item),id);
  for(const browser of ['chrome','firefox','safari']) {
   const report=JSON.parse(readFileSync(new URL(`reports/extended-tracer-${browser}.json`,root),'utf8'));
   const row=report.results.find(x=>x.id===id);
   assert.ok(row?.passed&&row.published&&!report.probe,`${browser} ${id}`);
   assert.equal(row.sourceHash,createHash('sha256').update(readFileSync(new URL(`public/docs/examples/${id}.scm`,root))).digest('hex'));
   assert.equal(row.query,item.query);
   assert.ok(row.replayUnchanged&&row.sourceHighlights&&row.previousNext&&row.lightDark);
   assert.ok(row.savedBytes>0&&row.savedBytes<10000000);
   assert.ok(row.steps>1000&&row.steps<=12000);
   assert.ok(!row.events.some(event=>/exception|limit/.test(event)));
   assert.ok(['passed','equivalent','exercise-result'].includes(compareResult(item,{actual:row.output,queryOutput:row.queryOutput}).status),`${browser} ${id} result`);
   if(id==='example-083') {
    assert.match(row.output,/Celsius temp = 25/);
    assert.doesNotMatch(row.queryOutput,/Celsius temp = 25/);
   }
  }
 }
});

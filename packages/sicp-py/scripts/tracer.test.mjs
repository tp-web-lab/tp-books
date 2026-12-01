import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Only current verified examples expose the Python tracer',()=>{
 const candidates=JSON.parse(read('scripts/tracer-candidates.json')).ids;
 const results=JSON.parse(read('reports/chrome-tracer.json')).results;
 let enabled=0;
 for(const e of JSON.parse(read('manifest.json')).examples.filter(e=>e.source)){
  const r=results.find(r=>r.id===e.id);
  const expected=candidates.includes(e.id)&&r?.verificationVersion===2&&r.passed&&r.query===e.query&&r.sourceHash===createHash('sha256').update(read('public/docs/'+e.source)).digest('hex');
  const tag=read('public/docs/'+e.page).match(new RegExp('<tp-python id="example-'+e.id.replaceAll('.','\\.')+'"[^>]*>'))?.[0];
  assert.ok(tag,e.id);assert.equal(/\btracer(?:\s|>)/.test(tag),Boolean(expected),e.id);
  if(expected)enabled++;
 }
 assert.ok(enabled>0);
});

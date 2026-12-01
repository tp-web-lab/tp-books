import {execFileSync} from 'node:child_process';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {compareExpected} from './compare.mjs';
const root=new URL('../',import.meta.url),read=p=>readFileSync(new URL(p,root),'utf8');
const m=JSON.parse(read('manifest.json'));
test('Published chapters 1–3 and all exercises are retained',()=>{
 assert.equal(m.pages.length,72);assert.equal(m.exercises.length,225);assert.equal(m.exercises.filter(x=>x.programming).length,160);
 assert.deepEqual(m.unhandled,{});assert.ok(m.pages.every(x=>/^[123](\.\d+)*$/.test(x.id)));
 for(const p of m.pages){assert.ok(existsSync(new URL('public/docs/'+p.file,root)));assert.match(read('public/docs/'+p.file),/tp-toc position="end" expand-all/);}
});
test('Every programming exercise has a runnable solution, explicit local feedback and a query',()=>{
 for(const e of m.exercises.filter(e=>e.programming)){
  assert.ok(e.solution,e.number);assert.ok(e.test,e.number);
  const q=read('public/docs/'+e.file);assert.match(q,/Query\n: `run_exercise\(\)`/);assert.match(q,/Feedback\n: `exercise-\d+-\d+\.test\.py`/);assert.match(q,/proposed solution/);assert.match(q,/::include\{exercise-\d+-\d+\.solution\.py mode=raw\}/);
  assert.match(read('public/docs/'+e.test),/import unittest/);assert.doesNotMatch(read('public/docs/'+e.test),/\.solution\.py|exec\(/);
 }
});
test('Interactive examples have individual sources and explicit queries; unsupported concurrency stays static',()=>{
 assert.equal(m.examples.filter(e=>e.source).length,412);
 assert.equal(m.examples.filter(e=>e.status==='static').length,5);
 assert.equal(m.examples.filter(e=>e.status==='source-error').length,0);
 for(const e of m.examples.filter(e=>e.source))assert.ok(existsSync(new URL('public/docs/'+e.source,root)),e.id);
});
test('Generated file URLs point to actual local images and question sources',()=>{
 for(const file of [...m.pages.map(p=>p.file),...m.exercises.filter(e=>e.programming).map(e=>e.file)]){
  for(const [,src] of read('public/docs/'+file).matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)) {
   if(/^(https?:|data:)/.test(src))continue;
   const base=src.startsWith('docs/')?root:new URL('public/docs/'+file,root);
   assert.ok(existsSync(new URL(src.startsWith('docs/')?'public/'+src:src,base)),`${file}: ${src}`);
  }
  for(const [,src] of read('public/docs/'+file).matchAll(/\bsrc="([^"#]+)"/g)){
   if(/^(https?:|data:)/.test(src))continue;
   assert.ok(existsSync(new URL(src,new URL('public/docs/'+file,root))),`${file}: ${src}`);
  }
 }
});
test('Unittest oracle records match the current corrected solutions',()=>{
 const records=JSON.parse(read('reports/test-oracles.json'));
 assert.equal(records.length,160);
 for(const e of m.exercises.filter(e=>e.programming))assert.equal(records.find(r=>r.number===e.number)?.sourceHash,createHash('sha256').update(read('public/docs/'+e.solution)).digest('hex'),e.number);
});
test('Comparison handles setup output, floating precision and truncated stream output',()=>{
 assert.ok(compareExpected('setup\n0.24999987500000073\nNone\n','0.249999875000001').passed);
 assert.ok(compareExpected('1\n2\n3\n4\nNone','1\n2\n...').passed);
 assert.equal(compareExpected('setup\nwrong\nNone','42').passed,false);
});

test('Student programs contain their definitions without a hidden SICP runtime',()=>{
 for(const file of [...m.examples.filter(e=>e.source).map(e=>e.source),...m.exercises.filter(e=>e.programming).flatMap(e=>[e.solution,e.file])]) {
  assert.doesNotMatch(read('public/docs/'+file), /from sicp import|sicp-py-runtime|open_url|ModuleNotFoundError/,file);
 }
 assert.equal(read('public/docs/examples/example-1.1.2-1.py').trim(),'size = 2');
 assert.match(read('public/docs/examples/example-2.1.1-2.py'),/def pair\(a, b\):\n    return \[a, b\]/);
});

test('Arithmetic queries evaluate values directly, retaining useful output statements',()=>{
 assert.equal(m.examples.find(e=>e.id==='1.1.1-9').query,'(3 * 5) + (10 - 6)');
 const checks = `import ast, sys
sys.path.insert(0, 'scripts')
from query_expression import query_expression
cases = [
 ('print((3 * 5) + (10 - 6))', '(3 * 5) + (10 - 6)'),
 ('print((1, 2))', '(1, 2)'),
 ('print((n := 1))', '(n := 1)'),
 ('print("step", 2)', 'print("step", 2)'),
 ('print(2, end="!")', 'print(2, end="!")'),
 ('print(*values)', 'print(*values)'),
 ('def print(x): return x + 1\\nprint(2)', 'print(2)'),
 ('print("setup")\\nprint(19)', '19'),
 ('def report():\\n    print("step")\\nreport()', 'report()'),
]
for code, expected in cases:
 actual = query_expression(code, ast.parse(code).body[-1])
 assert actual == expected, (code, actual)
`;
 execFileSync('python3',['-c',checks],{cwd:root,stdio:'pipe'});
});

test('Direct string values match printed book text without accepting different values',()=>{
 assert.ok(compareExpected("75\n50\n'Insufficient funds'",'Insufficient funds').passed);
 assert.ok(compareExpected("'y'",'y').passed);
 assert.equal(compareExpected("'wrong'",'ok').passed,false);
 assert.ok(compareExpected("Probe: x = 25\n'done'", "Probe: x = 25\ndone").passed);
});

test('Adjacent duplicate examples collapse to one demonstration with working legacy anchors',()=>{
 assert.equal(m.duplicates.length,15);
 for(const item of m.duplicates){
  const page=read('public/docs/'+item.page);
  assert.ok(page.includes(`<span id="example-${item.id}"></span>`));
  assert.ok(page.includes(`<tp-python id="example-${item.kept}"`));
  assert.ok(!page.includes(`<tp-python id="example-${item.id}"`));
  assert.ok(!m.examples.some(e=>e.id===item.id));
 }
 assert.ok(m.examples.some(e=>e.id==='1.1.4-7'));
 assert.ok(m.examples.some(e=>e.id==='1.1.4-8'));
 assert.equal(m.examples.find(e=>e.id==='1.1.4-9').expected,'136');
});

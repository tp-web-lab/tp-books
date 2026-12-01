import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {createHash} from 'node:crypto';
import {coding,workspace} from './exercises/catalog.mjs';import {executableSolutions} from './exercises/solutions/index.mjs';
const root=new URL('../',import.meta.url);
test('Each programming exercise supplies a complete copyable program, query and expected result',()=>{
 assert.deepEqual(new Set(Object.keys(executableSolutions)),coding);
 for(const [number,item] of Object.entries(executableSolutions)){
  assert.equal(typeof item.code,'string');assert.ok(item.query.trim(),number);assert.equal(typeof item.expected,'string');
  assert.match(item.label,/^(TP|SICP) proposed solution$/);assert.equal(item.reference??null,workspace(number));
  const filename='exercise-'+number.replace('.','-');
  const definition=readFileSync(new URL('public/docs/exercises/'+filename+'.md',root),'utf8');
  const source=readFileSync(new URL('public/docs/exercises/'+filename+'.solution.scm',root),'utf8');
  assert.ok(source.includes(item.code),number);assert.ok(source.includes(item.query),number);
  assert.ok(definition.includes('    ```scheme\n    ::include{'+filename+'.solution.scm mode=raw}\n    ```'),number+' included solution');
  assert.equal(definition.includes('Compiling and running the metacircular evaluator can take several minutes.'),number==='5.50');
  assert.doesNotMatch(definition,/No automatic grading is provided|not a complete, independently executed replacement/);
 }
});
test('Recorded solution hashes cover the Solution field and its include directive',()=>{
 const records=JSON.parse(readFileSync(new URL('exercises.json',root)));
 for(const r of records.filter(r=>r.file)){
  const definition=readFileSync(new URL('public/docs/'+r.file,root),'utf8');
  const solution=definition.split('\nSolution\n:\n')[1].trimEnd().split('\n').map(line=>line.slice(4)).join('\n');
  assert.equal(createHash('sha256').update(solution).digest('hex'),r.solutionSha256,r.number);
 }
});


test('Browser solution records match distributed sources and include execution timings', () => {
 const records = JSON.parse(readFileSync(new URL('solution-browser-verification.json', root))).results;
 assert.equal(records.length, Object.keys(executableSolutions).length);
 const hash = value => createHash('sha256').update(value).digest('hex');
 for (const [number, item] of Object.entries(executableSolutions)) {
  const record = records.find(record => record.number === number);
  assert.ok(record, number);
  const reference = item.reference ? readFileSync(new URL(`public/docs/exercises/reference-${item.reference}.scm`, root), 'utf8') : '';
  const source = readFileSync(new URL(`public/docs/exercises/exercise-${number.replace('.', '-')}.solution.scm`, root), 'utf8');
  assert.equal(record.sourceSignature, hash(reference + '\n' + source), number);
  assert.equal(record.component, item.reference ? 'tp-scheme-playground' : 'tp-scheme', number);
  assert.equal(record.sourceMatches, true, number);
  assert.equal(record.shadow, false, number);
  assert.equal(record.expected, item.expected, number);
  assert.equal(record.actual, item.expected, number);
  assert.equal(record.passed, true, number);
  assert.ok(Number.isFinite(record.executionMilliseconds) && record.executionMilliseconds >= 0, number);
  assert.ok(record.milliseconds >= record.executionMilliseconds, number);
  assert.ok(Number.isFinite(Date.parse(record.checkedAt)), number);
 }
});

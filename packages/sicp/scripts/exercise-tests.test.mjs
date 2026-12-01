import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {exerciseTestSource} from './exercise-tests/generate.mjs';
import {extraCases} from './exercise-tests/cases.mjs';
const root=new URL('../',import.meta.url);
const records=JSON.parse(readFileSync(new URL('exercises.json',root)));
test('All 257 programming questions have reproducible SRFI-64 files and a plain Feedback filename',()=>{
 const programming=records.filter(r=>r.file);assert.equal(programming.length,257);
 for(const item of programming){
  const filename=`exercise-${item.number.replace('.','-')}.test.scm`;
  assert.equal(item.test,'exercises/'+filename,item.number);
  const source=readFileSync(new URL('public/docs/'+item.file,root),'utf8');
  assert.ok(source.includes('\nFeedback\n: '+filename+'\n'),item.number);
  const tests=readFileSync(new URL('public/docs/'+item.test,root),'utf8');
  assert.equal(tests,exerciseTestSource(item.number),item.number);
  assert.match(tests,/\(test-begin /);assert.match(tests,/\(test-end /);
  assert.doesNotMatch(tests,/\.solution\.scm/);
  assert.equal((tests.match(/\(test-equal /g)||[]).length,1+(extraCases[item.number]?.length??0),item.number);
 }
});
test('Reading exercises remain ungraded and unrelated to programming test files',()=>{
 for(const item of records.filter(r=>r.kind==='reading'))assert.equal(item.test,undefined,item.number);
});

test('Browser audit requires both outcomes and rejects stale source or test results', async()=>{
 const {currentTestResult,summarizeTestResults}=await import('./exercise-tests/audit.mjs');
 const {createHash}=await import('node:crypto');
 const hash=s=>createHash('sha256').update(s).digest('hex');
 const result={passed:true,solutionSignature:hash('solution'),testSignature:hash('tests'),solution:{status:'passed',milliseconds:200},mutant:{status:'failed',milliseconds:100}};
 assert.equal(currentTestResult(result,'solution','tests'),result);
 assert.equal(currentTestResult(result,'changed','tests'),null);
 assert.equal(currentTestResult(result,'solution','changed'),null);
 const summary=summarizeTestResults([{result},{result:{...result,mutant:{status:'passed',milliseconds:50}}},{result:null}]);
 assert.equal(summary.passed,1);assert.equal(summary.failed,1);assert.equal(summary.notVerified,1);
 assert.equal(summary.wrongAnswersRejected,1);assert.equal(summary.solutionsPassed,2);
 assert.equal(summary.solutionMilliseconds,400);assert.equal(summary.mutantMilliseconds,150);
 assert.equal(summary.medianSolutionMilliseconds,200);
});

test('Every advanced programming exercise has several extra inputs and a demonstration-only false answer',async()=>{
 const {advancedCases}=await import('./exercise-tests/advanced-cases.mjs');
 const {falseAnswer}=await import('./exercise-tests/false-answer.mjs');
 const advanced=records.filter(r=>r.file&&/^[345]\./.test(r.number));
 assert.equal(advanced.length,147);
 for(const item of advanced){
  assert.ok(advancedCases[item.number]?.length>=2,item.number);
  assert.equal(falseAnswer(item).strategy,'demonstration-only',item.number);
  assert.doesNotMatch(falseAnswer(item).source,/load-project|solution\.scm/,item.number);
 }
});

test('Advanced audit requires original scenario acceptance by the false answer and all added assertions on the solution',async()=>{
 const {currentTestResult}=await import('./exercise-tests/audit.mjs');const {createHash}=await import('node:crypto');const hash=s=>createHash('sha256').update(s).digest('hex');
 const record={solutionSignature:hash('s'),testSignature:hash('t'),mutantStrategy:'demonstration-only',mutant:{status:'failed',assertions:['passed','failed']},solution:{status:'passed',assertions:['passed','passed','passed']}};
 assert.equal(currentTestResult(record,'s','t',3),record);
 assert.equal(currentTestResult({...record,mutant:{assertions:['failed']}},'s','t',3),null);
 assert.equal(currentTestResult({...record,solution:{assertions:['passed']}},'s','t',3),null);
});

test('An advanced verification timeout remains a recorded failure rather than an unverified stale result',async()=>{
 const {currentTestResult,summarizeTestResults}=await import('./exercise-tests/audit.mjs');const {createHash}=await import('node:crypto');const hash=s=>createHash('sha256').update(s).digest('hex');
 const record={passed:false,solutionSignature:hash('s'),testSignature:hash('t'),mutantStrategy:'demonstration-only',mutant:{status:'failed',assertions:['passed','failed']},error:'WebDriver host deadline'};
 assert.equal(currentTestResult(record,'s','t',3),record);
 assert.equal(currentTestResult(record,'s','changed',3),null);
 const summary=summarizeTestResults([{result:record}]);assert.equal(summary.failed,1);assert.equal(summary.notVerified,0);
});

import {readFileSync, existsSync, writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {extraCases} from './cases.mjs';
import {advancedCases} from './advanced-cases.mjs';
const root=new URL('../../',import.meta.url);
const hash=s=>createHash('sha256').update(s).digest('hex');
const seconds=n=>Number.isFinite(n)?(n/1000).toFixed(2):'—';
const escape=x=>String(x??'').replaceAll('|','\\|').replaceAll('\n',' ');
export function currentTestResult(record, solution, tests, advancedAssertions=0) {
 if(advancedAssertions && record?.passed!==false && (record?.mutantStrategy!=='demonstration-only' || record?.mutant?.assertions?.[0]!=='passed' || record?.solution?.assertions?.length!==advancedAssertions || record.solution.assertions.some(status=>status!=='passed'))) return null;
 return record?.solutionSignature===hash(solution)&&record?.testSignature===hash(tests)?record:null;
}
export function summarizeTestResults(rows) {
 const records=rows.map(r=>r.result).filter(Boolean);
 const timings=records.map(r=>r.solution?.milliseconds).filter(Number.isFinite).sort((a,b)=>a-b);
 return {
  passed:records.filter(r=>r.passed&&r.solution?.status==='passed'&&r.mutant?.status==='failed').length,
  failed:records.filter(r=>!r.passed||r.solution?.status!=='passed'||r.mutant?.status!=='failed').length,
  notVerified:rows.length-records.length,
  solutionsPassed:records.filter(r=>r.solution?.status==='passed').length,
  wrongAnswersRejected:records.filter(r=>r.mutant?.status==='failed').length,
  demonstrationOnlyRejected:records.filter(r=>r.mutantStrategy==='demonstration-only'&&r.mutant?.status==='failed'&&r.mutant?.assertions?.[0]==='passed').length,
  solutionMilliseconds:timings.reduce((a,b)=>a+b,0),
  mutantMilliseconds:records.reduce((n,r)=>n+(r.mutant?.milliseconds??0),0),
  medianSolutionMilliseconds:timings.length?(timings[Math.floor((timings.length-1)/2)]+timings[Math.floor(timings.length/2)])/2:null,
  maxSolutionMilliseconds:timings.at(-1)??null,
 };
}
export function exerciseTestsAudit() {
 const exercises=JSON.parse(readFileSync(new URL('exercises.json',root))).filter(r=>r.file).map(item=>({
  ...item,assertions:1+(extraCases[item.number]?.length??0),
  source:readFileSync(new URL(`public/docs/exercises/exercise-${item.number.replace('.','-')}.solution.scm`,root),'utf8'),
  tests:readFileSync(new URL('public/docs/'+item.test,root),'utf8'),
 }));
 const assertions=exercises.reduce((n,r)=>n+r.assertions,0);
 const browsers=[['Chromium',''],['Firefox','-firefox'],['Safari','-safari']].map(([name,suffix])=>{
  const file=new URL(`exercise-tests-verification${suffix}.json`,root);
  const report=existsSync(file)?JSON.parse(readFileSync(file)):{results:[]};
  const rows=exercises.map(({source,tests,...item})=>({...item,result:currentTestResult(report.results.find(r=>r.number===item.number),source,tests,advancedCases[item.number]?1+advancedCases[item.number].length:0)}));
  return {browser:name,version:report.version??null,checkedAt:report.checkedAt??null,attempts:report.attempts??[],...summarizeTestResults(rows),rows};
 });
 const primary=browsers[0];
 writeFileSync(new URL('reports/exercise-tests-results.json',root),JSON.stringify({generatedAt:new Date().toISOString(),exercises:exercises.length,assertions,passed:primary.passed,failed:primary.failed,notVerified:primary.notVerified,results:primary.rows,browsers},null,2)+'\n');
 return `
## Programming exercise test files

All **${exercises.length} programming exercises** have a separate \`.test.scm\` file, named directly in **Feedback**. The 100 reading exercises remain unchanged. The suites contain **${assertions} assertions**, including extra boundary cases for ${Object.keys(extraCases).length} exercises. Generate them with \`pnpm --filter @tp/book-sicp tests:sync\`; the normal adaptation also preserves these fields and files.

The initial contract is the announced demonstration result, independently stored in each test file. Interpreter tests call the learner's \`run-exercise\`; playground tests check the initial program output captured before the tests. This avoids a second execution of stateful projects and the compiled metacircular evaluator. Extra checks call the procedures explicitly named in the file. No test imports the proposed solution. The test framework is isolated from submitted definitions of \`eval\` and \`apply\`; native evaluation still resolves the learner’s definitions. Alternate procedure names need an adapter.

These are behavioral regression checks, not exhaustive grading: they do not prove asymptotic complexity, establish all mathematical properties, evaluate explanations or guarantee every valid alternate representation is accepted.

All 147 programming exercises in chapters 3–5 now have at least two additional checks: empty and singleton structures, state reset and reuse, errors, stream prefixes, scope, short-circuiting, laziness and memoization, nondeterministic failure/backtracking, query joins and filters, machine stack/register behavior, lexical addresses and compiled/interpreted calls. The compiled metacircular evaluator is reused after its initial setup for further factorial inputs and a conditional; it is not compiled again for each test.

Finite stream prefixes do not prove productivity for every stream, and the semaphore/serialization checks do not simulate true parallel threads. The 5.52 suite checks the generated C source but does not compile C; the separate C audit remains relevant. Its initial entry-point check incorrectly used a string-search helper; this test was corrected to scan with standard substring operations, then reverified in all three browsers.

For these 147 exercises the false answer reproduces only the demonstration result: the original scenario must pass and the added checks must reject it. Successful verification also requires every expected assertion to have run on the proposed solution. The other 110 exercises retain their wrong-result control. This rejects demonstration-only answers but is not exhaustive mutation testing.

### Additional advanced checks

| Chapter | Programming exercises | Additional assertions | Main contracts |
| --- | ---: | ---: | --- |
${[
 ['3','Empty structures, state reuse, errors, circuit and constraint boundaries, finite stream prefixes'],
 ['4','Scope, short-circuiting, memoization, failure/backtracking, multiple query inputs'],
 ['5','Base cases, stack/register invariants, lexical addresses, compiler calls, compiled evaluator inputs'],
].map(([chapter,description])=>{const cases=Object.entries(advancedCases).filter(([id])=>id.startsWith(chapter+'.'));return `| ${chapter} | ${cases.length} | ${cases.reduce((n,[id,rows])=>n+rows.length,0)} | ${description} |`;}).join('\n')}

### Browser verification

Each campaign loads the actual Markdown question, edits its answer field, submits the false answer described above, then the distributed proposed solution. Both outcomes are read from the question’s test iframe. A campaign passes an exercise only when its corrected answer passes **and** its wrong answer fails. Changed source or test hashes invalidate previous results. An invalid starter that cannot load is distinct from a failed assertion.

Safari means the installed Safari application, driven by Apple’s WebDriver, **not Playwright WebKit**. Safari uses the built components distributed with the book; Chromium and Firefox use the same component sources through the development server. Browser versions are recorded where available. The previous solution-only audits remain separate.

| Browser | Version | Corrected answers passed | Wrong answers rejected | Demonstration-only rejected | Complete checks passed | Failed | Not verified |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
${browsers.map(b=>`| ${b.browser} | ${b.version??'not recorded'} | ${b.solutionsPassed} | ${b.wrongAnswersRejected} | ${b.demonstrationOnlyRejected} | ${b.passed} | ${b.failed} | ${b.notVerified} |`).join('\n')}

Timings below measure submission through test completion, including component/runtime startup. Only completed submissions contribute to these timing summaries; interrupted attempts retain their elapsed times in the JSON and the retry table. Totals sum individual submissions, not wall-clock campaign duration: the Playwright page concurrency is configurable (this campaign uses two Chromium pages and one Firefox page), and Safari runs sequentially, so these values are **not a controlled browser benchmark**. The JSON also retains each exercise's total elapsed time, timestamps and, for Safari, WebDriver command timings and sleep/interruption detection.

| Browser | Corrected answers total (s) | Wrong answers total (s) | Corrected answer median (s) | Corrected answer maximum (s) |
| --- | ---: | ---: | ---: | ---: |
${browsers.map(b=>`| ${b.browser} | ${seconds(b.solutionMilliseconds)} | ${seconds(b.mutantMilliseconds)} | ${seconds(b.medianSolutionMilliseconds)} | ${seconds(b.maxSolutionMilliseconds)} |`).join('\n')}

Run \`pnpm --filter @tp/book-sicp verify:tests\` with the tp-components source server at \`COMPONENTS_URL\` (default \`http://127.0.0.1:4198/\`). Select Firefox with \`SICP_BROWSER=firefox\`. For native Safari, build SICP and start \`safaridriver -p 4445\`, then run \`pnpm --filter @tp/book-sicp verify:tests:safari\`. Remote automation must be enabled in Safari. Optional \`SICP_IDS=1.3,4.1\` restricts either runner; \`SICP_WORKERS\` controls Playwright page concurrency. The limit for exercise 5.50 is 15 minutes in Chromium/Firefox and 30 minutes in Safari. Safari’s limit was increased after the initial 15-minute host deadline was exceeded; \`SICP_LONG_TEST_TIMEOUT\` can override it in milliseconds. A timed-out WebDriver session must be released before retrying; retained attempts below distinguish this from assertion failures. [Download results, source hashes and timings](docs/exercise-tests-results.json).

${browsers.some(b=>b.attempts.length)?`### Retried attempts

These attempts did not complete successfully and remain recorded even after a retry. A host deadline reports an incomplete verification, not a failed Scheme assertion. The Safari 5.50 retry used a fresh Safari process after its automation session stopped responding.

| Browser | Exercise | Checked at (UTC) | Elapsed (s) | Outcome |
| --- | --- | --- | ---: | --- |
${browsers.flatMap(b=>b.attempts.map(r=>`| ${b.browser} | ${r.number} | ${r.checkedAt} | ${seconds(r.milliseconds)} | ${escape(r.error)} |`)).join('\n')}
`:''}

${browsers.map(b=>`### ${b.browser}: exercise results

| Exercise | Test file | Assertions | Corrected answer | Wrong answer | Corrected answer (s) | Wrong answer (s) | Limit or error |
| --- | --- | ---: | --- | --- | ---: | ---: | --- |
${b.rows.map(r=>`| [${r.number}](${r.page}#sicp-exercise-${r.number.replace('.','-')}) | [${r.test.split('/').at(-1)}](${r.test}) | ${r.assertions} | ${r.result?.solution?.status??(r.result?.error?'not completed':'not verified')} | ${r.result?.mutant?.status==='failed'?'rejected':r.result?'not rejected':'not verified'} | ${seconds(r.result?.solution?.milliseconds)} | ${seconds(r.result?.mutant?.milliseconds)} | ${escape(r.result?.error??'')} |`).join('\n')}`).join('\n\n')}
`;
}

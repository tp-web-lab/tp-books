import {falseAnswer} from './exercise-tests/false-answer.mjs';
import { chromium, firefox } from '@playwright/test';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import {startVerificationGuard} from './browser-verification-guard.mjs';
const root = new URL('../', import.meta.url);
const all = JSON.parse(readFileSync(new URL('exercises.json', root))).filter(r=>r.file);
const ids = process.env.SICP_IDS?.split(',');
const requested = all.filter(r=>!ids || ids.includes(r.number));
const base = process.env.COMPONENTS_URL || 'http://127.0.0.1:4198/';
const engine = process.env.SICP_BROWSER || 'chromium';
if (!['chromium','firefox'].includes(engine)) throw Error('Use chromium or firefox');
const path = new URL(process.env.SICP_TEST_REPORT || `exercise-tests-verification${engine==='chromium'?'':'-'+engine}.json`,root);
const built = process.env.COMPONENTS_BUILT === '1';
const previous = existsSync(path) ? JSON.parse(readFileSync(path)).results : [];
const results = new Map(previous.map(r=>[r.number,r]));
const hash = text => createHash('sha256').update(text).digest('hex');
const browser = await ({chromium,firefox}[engine]).launch();
const version = browser.version();
const guard = startVerificationGuard();
function save() { writeFileSync(path, JSON.stringify({checkedAt:new Date().toISOString(),browser:engine==='firefox'?'Firefox':'Chromium',version,environment:guard.snapshot(),results:[...results.values()].sort((a,b)=>a.number.localeCompare(b.number,undefined,{numeric:true}))},null,2)+'\n'); }
async function verify(item) {
 const page = await browser.newPage();
 const started = performance.now();
 const timingMark = guard.mark();
 const name = item.component;
 const solution = readFileSync(new URL(`public/docs/exercises/exercise-${item.number.replace('.','-')}.solution.scm`,root),'utf8');
 const tests = readFileSync(new URL('public/docs/'+item.test,root),'utf8');
 const record = {number:item.number,component:name,test:item.test,solutionSignature:hash(solution),testSignature:hash(tests),checkedAt:new Date().toISOString()};
 let timer;
 try {
  await Promise.race([(async()=>{
   await page.route('**/sicp-test-fixture.html', route=>route.fulfill({contentType:'text/html',body:'<!doctype html><html><body></body></html>'}));
   await page.route('**/sicp-feedback/**', async route=>{
    const url=new URL(route.request().url());
    const relative=decodeURIComponent(url.pathname.split('/sicp-feedback/')[1]);
    const file=new URL('public/docs/'+relative,root);
    if(!file.href.startsWith(new URL('public/docs/',root).href)) return route.abort();
    try {await route.fulfill({body:readFileSync(file),contentType:relative.endsWith('.json')?'application/json':'text/plain'});}catch{await route.fulfill({status:404,body:'Not found'});}
   });
   await page.goto(new URL('sicp-test-fixture.html',base).href);
   await page.evaluate(async({name,file,built})=>{
    await import(built ? `/@tp/tp-components/components/${name.slice(3)}/${name.slice(3)}.js` : `/src/components/${name.slice(3)}/${name.slice(3)}.ts`);
    const question=document.createElement(name); question.setAttribute('open','');question.setAttribute('src','/sicp-feedback/'+file);document.body.append(question);
   },{name,file:item.file,built});
   await page.waitForFunction(name=>document.querySelector(name+' [data-tp-question-form-content] tp-code-editor')?.getValue().includes('implement the requested program'),name,{timeout:90000});
   // Project loading also runs its intentionally incomplete initial source.
   // Wait for its completion before submitting the edited response.
   if(item.kind==='playground') await page.waitForFunction(name=>document.querySelector(name)?.ready===true,name,{timeout:90000});
   async function submit(source) {
    const start=performance.now();
    await page.evaluate(async({name,source})=>{
     const q=document.querySelector(name), editor=q.querySelector('[data-tp-question-form-content] tp-code-editor');
     editor.setValue(source);editor.dispatchEvent(new CustomEvent('tp-code-editor-change',{bubbles:true,detail:{value:source}}));
     await q.submit();
    },{name,source});
    const report=page.frameLocator(name+' tp-iframe[title="Test execution"] iframe').locator('[data-tp-test-results][data-test-complete]');
    await report.waitFor({state:'attached',timeout:item.number==='5.50'?900000:180000});
    return {status:await report.getAttribute('data-test-result'),rows:await report.locator('tbody tr').allTextContents(),assertions:await report.locator('tbody tr').evaluateAll(rows=>rows.map(r=>r.getAttribute('data-test-status'))),milliseconds:Math.round(performance.now()-start)};
   }
   const mutant = falseAnswer(item); record.mutantStrategy=mutant.strategy;
   record.mutant = await submit(mutant.source);
   if(record.mutant.status!=='failed') throw Error('Incorrect answer was accepted');
   if(mutant.strategy==='demonstration-only'&&record.mutant.assertions[0]!=='passed')throw Error('Demonstration-only answer must pass the original scenario before failing new checks');
   record.solution = await submit(solution);
   if(record.solution.status!=='passed') throw Error('Proposed solution failed its tests');
   record.passed=true;
  })(), new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Verification timeout')),item.number==='5.50'?1000000:240000);})]);
 } catch(error) {record.passed=false;record.error=String(error.message??error);}
 finally {clearTimeout(timer);record.milliseconds=Math.round(performance.now()-started);record.environment=guard.snapshot(timingMark);results.set(item.number,record);save();console.log(item.number,record.passed?'PASS':'FAIL',record.milliseconds+'ms',record.error??'',record.passed?'':JSON.stringify(record.solution?.rows));await page.close().catch(()=>{});}
}
let cursor=0;
try {await Promise.all(Array.from({length:Number(process.env.SICP_WORKERS||2)},async()=>{while(cursor<requested.length) await verify(requested[cursor++]);}));}
finally {await browser.close();guard.stop();}
const checked=requested.map(r=>results.get(r.number));console.log(`${checked.filter(r=>r.passed).length}/${checked.length} solutions passed; wrong-answer checks included.`);if(checked.some(r=>!r.passed))process.exitCode=1;

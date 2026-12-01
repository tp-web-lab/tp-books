import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {chromium,firefox} from '@playwright/test';
import {compareResult} from './compare-results.mjs';
const root=new URL('../',import.meta.url);
const examples=JSON.parse(readFileSync(new URL('examples.json',root)));
const name=process.env.BROWSER||'chrome';
const browser=await(name==='firefox'?firefox.launch():chromium.launch({channel:'chrome'}));
const page=await browser.newPage({viewport:{width:1280,height:950}});
await page.routeWebSocket('**',()=>{});
const results=[];
try {
 for(const suffix of ['003','005','008','013','069','074','081']) {
  const item=examples.find(e=>e.id==='example-'+suffix),start=performance.now();
  await page.goto((process.env.BOOK_URL||'http://127.0.0.1:4407/')+'#/'+item.page);
  const host=page.locator('tp-scheme#'+item.id);
  await host.waitFor({state:'attached',timeout:45000});
  await host.evaluate(el=>{for(let p=el.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;});
  await page.waitForFunction(id=>document.getElementById(id)?.querySelector('tp-code-editor')?.getValue?.()?.length,item.id,{timeout:45000});
  await host.locator(':scope > .tp-interpreter-panel > .tp-interpreter-prompt > [data-command=trace]').click();
  await page.waitForFunction(id=>{const t=document.getElementById(id)?.querySelector('tp-scheme-tracer');return t?.getCode?.()&&JSON.parse(t.getCode()).trace.length;},item.id,{timeout:45000});
  const tracer=host.locator('tp-scheme-tracer');
  const checked=await tracer.evaluate(el=>{
   const data=JSON.parse(el.getCode());let checks=0;const highlights=[];
   const check=i=>{const step=data.trace[i],actual=[...el.querySelectorAll('[data-role=recorded] mark')].map(n=>n.textContent).join('');
    const expected=step.source_range?data.code.slice(step.source_range.start,step.source_range.end).replaceAll('\n',''):'';
    if(actual!==expected)throw Error('Highlight mismatch at step '+i+': '+JSON.stringify({actual,expected}));
    if(el.querySelector('[data-role=stdout]').textContent!==(step.stdout||''))throw Error('Output mismatch at step '+i);
    highlights.push(actual);checks++;
   };
   el.querySelector('[data-role=first]').click();check(0);
   const n=Math.min(data.trace.length,20);
   for(let i=1;i<n;i++){el.querySelector('[data-role=next]').click();check(i);}
   if(n>1){el.querySelector('[data-role=previous]').click();check(n-2);}
   for(const [i,step]of data.trace.entries())if(['call','return','exception'].includes(step.event)){el.goTo(i);check(i);}
   el.querySelector('[data-role=last]').click();check(data.trace.length-1);
   return{checks,highlights,actual:el.querySelector('[data-role=stdout]').textContent,steps:data.trace.length,rawSteps:data.trace.reduce((n,s)=>n+(s.grouped_steps||1),0),json:el.getCode()};
  });
  const comparison=compareResult(item,checked);assert.ok(['passed','equivalent','exercise-result'].includes(comparison.status));
  if(suffix==='003'){assert.ok(checked.highlights.includes('(* 3 5)'));assert.ok(checked.highlights.includes('(- 10 6)'));await tracer.evaluate(t=>t.goTo(1));await tracer.screenshot({path:`/tmp/sicp-steps-${name}.png`});}
  if(['005','074'].includes(suffix))assert.ok(checked.steps<checked.rawSteps);
  // Saved recordings must preserve compact steps and precise highlights without recording again.
  await page.route('**/__steps-replay.json',route=>route.fulfill({contentType:'application/json',body:checked.json}));
  await tracer.evaluate(async t=>{t.trace='/__steps-replay.json';await t.refresh();t.goTo(100000);});
  assert.equal(await tracer.locator('[data-role=stdout]').textContent(),checked.actual);
  assert.equal(JSON.parse(await tracer.evaluate(t=>t.getCode())).trace.length,checked.steps);
  await host.locator('tp-drawer [data-tp-drawer-close]').click();
  results.push({id:item.id,status:'passed',checks:checked.checks,steps:checked.steps,rawSteps:checked.rawSteps,milliseconds:Math.round(performance.now()-start),comparison});
  console.log(name,item.id,checked.rawSteps,'->',checked.steps,checked.checks,'UI checks');
 }
} finally {writeFileSync(new URL(`reports/tracer-steps-${name}.json`,root),JSON.stringify({date:new Date().toISOString(),browser:name,version:browser.version(),results},null,2)+'\n');await browser.close();}
assert.equal(results.length,7);

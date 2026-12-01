import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {chromium,firefox} from '@playwright/test';
import {supportsTracer,tracerSignature} from './tracer-candidates.mjs';
import {compareResult} from './compare-results.mjs';
const root=new URL('../',import.meta.url);
const examples=JSON.parse(readFileSync(new URL('examples.json',root)));
const name=process.env.BROWSER || 'chrome';
const browser=await(name==='firefox'?firefox.launch():chromium.launch({channel:'chrome'}));
const rejectedReaders = new Set([93,94,95,96,97,98,100,101,102,103,104,105,106,107].map(n=>'example-'+String(n).padStart(3,'0')));
const cases=examples.filter(item=>supportsTracer(item)||rejectedReaders.has(item.id));
const ids=process.env.SICP_IDS?.split(',');
const results=ids?JSON.parse(readFileSync(new URL(`reports/tracer-${name}.json`,root))).results.filter(r=>!ids.includes(r.id)):[];
let page=await browser.newPage({viewport:{width:1440,height:1000}}),current;
await page.routeWebSocket('**',()=>{});
try {
 for(const item of cases.filter(item=>!ids||ids.includes(item.id))) {
  const start=performance.now();
  let phase="load page";
  try {
   if (!supportsTracer(item)) {
    phase="standalone excluded trace";
    await page.route('**/__sicp-tracer-check.html', route=>route.fulfill({contentType:'text/html',body:'<!doctype html><html><body><script type="module" src="/@tp/tp-components/components/scheme-tracer/scheme-tracer.js"></script></body></html>'}));
    await page.goto((process.env.BOOK_URL || 'http://127.0.0.1:4407/')+'__sicp-tracer-check.html');current=undefined;
    await page.evaluate(async item=>{await customElements.whenDefined('tp-scheme-tracer');const t=document.createElement('tp-scheme-tracer');t.value=item.program;t.query=item.query;document.body.append(t);await t.refresh();},item);
    await page.locator('tp-scheme-tracer [data-role=run]').click();
    await page.waitForFunction(()=>{const t=document.querySelector('tp-scheme-tracer');return t?.getCode?.()&&JSON.parse(t.getCode()).trace.length>0;},null,{timeout:45000});
    const data=await page.locator('tp-scheme-tracer').evaluate(t=>{t.goTo(100000);return JSON.parse(t.getCode());});
    assert.equal(data.code,item.program.trimEnd()+'\n\n'+item.query);
    const last=data.trace.at(-1);assert.equal(last.event,'instruction_limit_reached');assert.match(last.exception_msg,/Internal operation limit: 100,000/);
    results.push({id:item.id,signature:tracerSignature(item),milliseconds:Math.round(performance.now()-start),steps:data.trace.length,status:'limited',context:'standalone tp-scheme-tracer',error:last.exception_msg});
    console.log(name,item.id,'limited',data.trace.length);continue;
   }
   if(current!==item.page){await page.goto((process.env.BOOK_URL || 'http://127.0.0.1:4407/')+'#/'+item.page);current=item.page;}
   const host=page.locator('tp-scheme#'+item.id);
   await host.waitFor({state:'attached',timeout:45000});
   await host.evaluate(el=>{for(let p=el.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;});
   phase='source ready';
   await page.waitForFunction(id=>document.getElementById(id)?.querySelector('tp-code-editor')?.getValue?.()?.length,item.id,{timeout:45000});
   assert.equal(await host.getAttribute('mode'),'simple');
   assert.equal(await host.getAttribute('tracer'),supportsTracer(item)?'':null);
   if(!supportsTracer(item))await host.evaluate(el=>{el.tracer=true;});
   const button=host.locator(':scope > .tp-interpreter-panel > .tp-interpreter-prompt > [data-command=trace]');
   phase="trace button";
   await button.click();
   phase="recording";
   await page.waitForFunction(id=>{
    const t=document.getElementById(id)?.querySelector('tp-scheme-tracer');
    const status=t?.querySelector('[data-role=status]');
    if(status?.classList.contains('trace-error'))throw Error(status.textContent);
    return t?.getCode?.() && JSON.parse(t.getCode()).trace.length>0;
   },item.id,{timeout:45000});
   const result=await host.locator('tp-scheme-tracer').evaluate(el=>{
    const trace=JSON.parse(el.getCode());el.goTo(100000);
    const actual=el.querySelector('[data-role=stdout]').textContent;
    el.goTo(0);const first=el.querySelector('[data-role=stdout]').textContent;
    return {actual,first,steps:trace.trace.length,code:trace.code,error:trace.trace.find(s=>s.event==='uncaught_exception'||s.event==='instruction_limit_reached')?.exception_msg};
   });
   assert.equal(result.code,item.program.trimEnd()+'\n\n'+item.query);
   const comparison=compareResult(item,result);
   if(supportsTracer(item))assert.ok(['passed','equivalent','exercise-result','expected-error'].includes(comparison.status),JSON.stringify(comparison));
   else assert.match(result.error||'',/Internal operation limit: 100,000/);
   assert.equal(await host.locator('tp-drawer').getAttribute('width'),'75%');
   await host.locator('tp-drawer [data-tp-drawer-close]').click();
   results.push({id:item.id,signature:tracerSignature(item),milliseconds:Math.round(performance.now()-start),steps:result.steps,comparison,error:result.error,status:supportsTracer(item)?'passed':'limited'});
   console.log(name,item.id,supportsTracer(item)?'passed':'limited',result.steps);
  }catch(error){console.error(await page.locator('tp-scheme#'+item.id).innerText().catch(()=>''));results.push({id:item.id,status:'failed',error:error.message,phase});console.error(name,item.id,phase,error.message);break;}
 }
} finally {
 writeFileSync(new URL(`reports/tracer-${name}.json`,root),JSON.stringify({date:new Date().toISOString(),browser:name,version:browser.version(),requested:cases.length,results},null,2)+'\n');
 await browser.close();
}
if(results.some(r=>r.status==='failed')||results.length!==cases.length)process.exitCode=1;

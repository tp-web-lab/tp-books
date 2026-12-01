import {createHash} from 'node:crypto';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { compareResult } from './compare-results.mjs';
const root = new URL('../', import.meta.url);
const engineRoot = new URL('../../../tp-components/src/components/scheme-tracer/', root);
if (!isMainThread) {
 try {
  const engine = await import(new URL('vendor/lips.js',engineRoot));
  const {initializeSchemeRecorder,recordScheme} = await import(new URL('recorder.js',engineRoot));
  await initializeSchemeRecorder(fileURLToPath(new URL('vendor/std.xcb',engineRoot)),engine);
  const result = await recordScheme(workerData.program, {query:workerData.query});
  const {schemeVisibleState}=await import(new URL('visible-steps.js',engineRoot));
  const redundant=result.trace.some((step,index)=>index && !['call','return'].includes(step.event) && !['call','return'].includes(result.trace[index-1].event) && !step.exception_msg && !result.trace[index-1].exception_msg && schemeVisibleState(step)===schemeVisibleState(result.trace[index-1]));
  if(redundant)throw Error('Consecutive unchanged visible states');
  const rawSteps=result.trace.reduce((n,step)=>n+(step.grouped_steps??1),0);
  const highlightedSteps=result.trace.filter(step=>step.source_range).length;
  const last = result.trace.at(-1);
  const error = result.trace.find(step => step.event === 'exception' || step.event === 'uncaught_exception' || step.event === 'instruction_limit_reached');
  parentPort.postMessage({actual:last?.stdout || '',queryOutput:result.query_stdout,error:error?.exception_msg,steps:result.trace.length,rawSteps,highlightedSteps,events:[...new Set(result.trace.map(step=>step.event))]});
 } catch(error) {parentPort.postMessage({actual:'',error:error.message});}
} else {
 const items = JSON.parse(readFileSync(new URL('examples.json',root)));
 const selected=process.env.SICP_IDS?.split(',');
 const results = selected?JSON.parse(readFileSync(new URL('reports/tracer-results.json',root))).results.filter(x=>!selected.includes(x.id)):[];
 const approved=JSON.parse(readFileSync(new URL('scripts/tracer-approved.json',root)));
 for (const item of items.filter(x=>!selected||selected.includes(x.id))) {
  const start=performance.now();
  const result=await new Promise(resolve=>{
   const worker=new Worker(new URL(import.meta.url),{workerData:item});
   let done=false;
   const finish=result=>{if(done)return;done=true;clearTimeout(timer);void worker.terminate();resolve(result);};
   const timer=setTimeout(()=>finish({actual:'',error:'Recording exceeded 30 seconds'}),30000);
   worker.once('message',finish);worker.once('error',error=>finish({actual:'',error:error.message}));
  });
  const comparison=compareResult(item,result);
  const recordingPassed=(!result.error || comparison.status==='expected-error') && ['passed','equivalent','exercise-result','expected-error'].includes(comparison.status);
  const enabled=recordingPassed&&approved.includes(item.id);
  results.push({signature:createHash("sha256").update(item.program.trimEnd()+"\n\n"+item.query).digest("hex"),id:item.id,page:item.page,enabled,recordingPassed,milliseconds:Math.round(performance.now()-start),...result,comparison});
  console.log(item.id,enabled?'enabled':'excluded',result.steps||0,result.error||comparison.status);
 }
 results.sort((a,b)=>a.id.localeCompare(b.id));
 writeFileSync(new URL('reports/tracer-results.json',root),JSON.stringify({date:new Date().toISOString(),results},null,2)+'\n');
}

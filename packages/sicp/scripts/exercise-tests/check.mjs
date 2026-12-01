import {Worker} from 'node:worker_threads';import {writeFileSync,readFileSync,existsSync} from 'node:fs';
import {advancedCases} from './advanced-cases.mjs';
const output=new URL('../../advanced-tests-preflight.json',import.meta.url);
const results=existsSync(output)?JSON.parse(readFileSync(output)):[];
// The compiled metacircular evaluator is verified in the browser campaigns.
const ids=Object.keys(advancedCases).filter(id=>process.env.SICP_IDS?process.env.SICP_IDS.split(',').includes(id):id!=='5.50').filter(id=>!process.env.SICP_ONLY_MISSING||!results.some(r=>r.number===id&&r.passed)).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
let cursor=0;
await Promise.all(Array.from({length:1},async()=>{while(cursor<ids.length){const id=ids[cursor++],start=performance.now();const result=await new Promise(resolve=>{const w=new Worker(new URL('check-worker.mjs',import.meta.url),{workerData:id});const timer=setTimeout(()=>{w.terminate();resolve({number:id,passed:false,error:'timeout'})},id==='5.50'?1200000:240000);w.once('message',r=>{clearTimeout(timer);w.terminate();resolve(r)});w.once('error',e=>{clearTimeout(timer);w.terminate();resolve({number:id,passed:false,error:e.message})});});result.milliseconds=Math.round(performance.now()-start);const old=results.findIndex(r=>r.number===id);if(old>=0)results[old]=result;else results.push(result);writeFileSync(new URL('../../advanced-tests-preflight.json',import.meta.url),JSON.stringify(results,null,2)+'\n');console.log(id,result.passed?'PASS':'FAIL',result.error??'',JSON.stringify(result.rows?.filter(r=>r.status!=='pass')));}}));
if(ids.some(id=>!results.find(r=>r.number===id)?.passed))process.exitCode=1;

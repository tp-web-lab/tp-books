import {Worker} from 'node:worker_threads';import {writeFileSync,readFileSync,existsSync} from 'node:fs';import {createHash} from 'node:crypto';
import {executableSolutions} from './registry.mjs';
for(const ch of [1,2,3,4,5])if(existsSync(new URL(`chapter${ch}.mjs`,import.meta.url)))await import(`./chapter${ch}.mjs`);
const root=new URL('../../../',import.meta.url),results=[];
for(const item of Object.values(executableSolutions)){
 if(process.env.SICP_IDS&&!process.env.SICP_IDS.split(',').includes(item.number))continue;
 const ref=item.reference?readFileSync(new URL(`public/docs/exercises/reference-${item.reference}.scm`,root),'utf8')+'\n':'';
 const program=ref+item.code;
 if(process.env.SICP_ONLY_STALE){const f=new URL('solution-verification.json',root);const old=existsSync(f)?JSON.parse(readFileSync(f,'utf8')):[];if(old.some(r=>r.number===item.number&&r.passed&&r.signature===createHash('sha256').update(program+'\n'+item.query).digest('hex')))continue;}
 const result=await new Promise(resolve=>{const w=new Worker(new URL('../../evaluate-worker.mjs',import.meta.url),{workerData:{program,query:item.query,traceCompiler:item.number==='5.50'}});const timer=setTimeout(()=>{w.terminate();resolve({error:'timeout'});},item.number==='5.50'?900000:180000);w.on('message',r=>{if(r.progress){console.log(item.number,'compiling',r.progress);return;}clearTimeout(timer);w.terminate();resolve(r)});w.once('error',e=>{clearTimeout(timer);w.terminate();resolve({error:e.message})});});
 const passed=!result.error&&result.actual===item.expected;
 results.push({...item,code:undefined,signature:createHash('sha256').update(program+'\n'+item.query).digest('hex'),passed,...result});console.log(item.number,passed?'PASS':'FAIL',result.error??result.actual);
}
const output=new URL('solution-verification.json',root);
const previous=existsSync(output)?JSON.parse(readFileSync(output,'utf8')):[];
const merged=new Map(previous.map(r=>[r.number,r]));for(const r of results)merged.set(r.number,r);
writeFileSync(output,JSON.stringify([...merged.values()].sort((a,b)=>a.number.localeCompare(b.number,undefined,{numeric:true})),null,2)+'\n');
console.log(results.filter(r=>r.passed).length+'/'+results.length);if(results.some(r=>!r.passed))process.exitCode=1;

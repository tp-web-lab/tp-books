import fs from 'node:fs';import {Worker} from 'node:worker_threads';import {parseExpressionAt} from 'acorn';import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,root),'utf8'),m=JSON.parse(read('manifest.json'));let worker;
const results=[];
for(const item of m.examples.filter(e=>e.source)){
 const source=read('public/docs/'+item.source),row={id:item.id,query:item.query,sourceHash:createHash('sha256').update(source).digest('hex')};
 if(parseExpressionAt(item.query,0,{ecmaVersion:'latest'}).type==='Literal'){row.passed=false;row.reason='A literal value alone has no useful evaluation steps';}
 else if(/math_random|runtime\(|get_time\(/.test(item.original)){row.passed=false;row.reason='Random or timing-dependent example';}
 else {
  worker??=new Worker(new URL('trace-preflight-worker.mjs',import.meta.url));const start=performance.now();
  Object.assign(row,await new Promise(resolve=>{const done=value=>{clearTimeout(timer);worker?.removeAllListeners('message');worker?.removeAllListeners('error');resolve(value);};const timer=setTimeout(()=>{worker.terminate();worker=undefined;done({passed:false,error:'Recording timeout (10 seconds)'});},10000);worker.once('message',done);worker.once('error',e=>done({passed:false,error:String(e)}));worker.postMessage({item,source});}));row.ms=Math.round(performance.now()-start);
 }
 results.push(row);console.log(row.id,row.passed?'PASS':'SKIP',row.error||row.reason||row.steps);
 fs.writeFileSync(new URL('reports/tracer-preflight.json',root),JSON.stringify({checkedAt:new Date().toISOString(),results},null,2)+'\n');
}
await worker?.terminate();

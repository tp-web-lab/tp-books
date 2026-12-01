export function decode(value,heap,seen=new Set()) {
 if(!Array.isArray(value))return value;
 if(value[0]==='UNDEFINED')return undefined;
 if(value[0]==='SPECIAL_FLOAT')return Number(value[1]);
 if(value[0]==='REF'){
  if(seen.has(value[1]))throw Error('Cyclic result requires a specific comparison');
  const next=new Set(seen);next.add(value[1]);const object=heap[value[1]];
  if(object?.[0]==='ARRAY')return object.slice(1).map(v=>decode(v,heap,next));
  if(object?.[0]==='INSTANCE')return Object.fromEntries(object.slice(2).map(([k,v])=>[k,decode(v,heap,next)]));
  if(object?.[0]==='FUNCTION')return {functionName:object[1]};
 }
 throw Error('Incomplete or unsupported recorded value: '+JSON.stringify(value));
}
export function same(a,b){if(typeof a==='number'&&typeof b==='number')return Object.is(a,b)||Math.abs(a-b)<=1e-12*Math.max(1,Math.abs(b));if(Array.isArray(a)&&Array.isArray(b))return a.length===b.length&&a.every((v,i)=>same(v,b[i]));if(a&&b&&typeof a==='object'&&typeof b==='object')return Object.keys(a).length===Object.keys(b).length&&Object.keys(b).every(k=>same(a[k],b[k]));return a===b;}
export function checkTrace(data,item,source){
 const steps=data.trace,last=steps?.at(-1);if(!last)throw Error('Empty trace');
 const error=steps.find(s=>s.exception_msg||/exception|limit/.test(s.event));if(error)throw Error(error.exception_msg||error.event);
 if(steps.length<2)throw Error('No visible progression');
 const offset=source.trimEnd().length+2;
 const expr=steps.findLast(s=>s.expression&&s.source_range?.start>=offset);
 const identifier=/^[$\w]+$/.test(item.query.trim());
 const recorded=identifier?last.globals?.[item.query.trim()]:expr?.expression.value;
 if(!identifier&&!expr)throw Error('No recorded query result');
 const heap=identifier?last.heap:expr.heap;
 let comparison;
 if(item.result!==undefined){const actual=decode(recorded,heap);if(!same(actual,JSON.parse(item.result)))throw Error('Trace result differs from interpreter: '+JSON.stringify(actual));comparison='value';}
 else if(item.resultType==='undefined'){if(decode(recorded,heap)!==undefined)throw Error('Expected undefined');comparison='undefined and output';}
 else if(item.resultType==='function'){if(!Array.isArray(recorded)||heap[recorded[1]]?.[0]!=='FUNCTION')throw Error('Expected function');comparison='function type and output';}
 else throw Error('No independent serializable result');
 const output=(item.output||[]).join('\n');if(output&&!last.stdout.startsWith(output))throw Error('Printed output differs from interpreter');
 return {steps:steps.length,expressions:steps.filter(s=>s.expression&&s.source_range?.start>=offset).length,comparison,queryOffset:offset};
}

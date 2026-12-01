// The active frame may be named "<lambda at line N>" while the event is "<lambda>".
export function traceResult(last, returnStep, query, expressionStep) {
 const global=/^[A-Za-z_]\w*$/.test(query);
 if(!global && !returnStep && expressionStep?.expression) return repr(expressionStep.expression.value,expressionStep.heap||{});
 const step=global?last:returnStep;
 const frame=step?.stack_to_render?.find(f=>f.is_highlighted&&!f.is_zombie);
 const value=global?step?.globals?.[query]:frame?.encoded_locals?.__return__;
 if(value===undefined)throw Error('No recorded result for '+query);
 return repr(value,step?.heap||{});
}
export function repr(value,heap,seen=new Set()){
  if(value===null)return 'None';if(typeof value==='boolean')return value?'True':'False';
  if(typeof value==='string')return "'"+value.replaceAll("'","\\'")+"'";
  if(!Array.isArray(value))return String(value);
  if(value[0]==='SPECIAL_FLOAT')return value[1];
  if(value[0]==='REF'){if(seen.has(value[1]))return '[...]';const next=new Set(seen);next.add(value[1]);const object=heap[value[1]];
   if(object?.[0]==='LIST')return '['+object.slice(1).map(v=>repr(v,heap,next)).join(', ')+']';
   if(object?.[0]==='TUPLE')return '('+object.slice(1).map(v=>repr(v,heap,next)).join(', ')+')';
  }throw Error('Unsupported result encoding: '+JSON.stringify(value));
 }

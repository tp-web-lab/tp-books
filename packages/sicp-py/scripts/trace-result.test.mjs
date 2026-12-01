import test from 'node:test';
import assert from 'node:assert/strict';
import {traceResult} from './trace-result.mjs';
test('Anonymous return uses the active frame despite its decorated name and retained parents',()=>{
 const step={func_name:'<lambda>',stack_to_render:[
  {func_name:'<lambda at line 4>',is_highlighted:true,encoded_locals:{__return__:55}},
  {func_name:'average_damp',is_highlighted:false,is_zombie:true,encoded_locals:{__return__:0}}
 ],heap:{}};
 assert.equal(traceResult({},step,'average_damp(square)(10)'),'55');
});
test('Recorded float precision and small values are not truncated',()=>{
 for(const value of [3.00009155413138,75.00014999664018,1e-12]){
  assert.equal(traceResult({globals:{x:value},heap:{}},null,'x'),String(value));
 }
});
test('Missing return is an error, not an undefined successful result',()=>{
 assert.throws(()=>traceResult({}, {stack_to_render:[]}, 'f()'),/No recorded result/);
});

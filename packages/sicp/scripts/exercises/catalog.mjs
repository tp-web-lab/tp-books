/** Reviewed selection: code construction/modification, not output prediction or proofs. */
export const coding = new Set();
const add=(chapter,values)=>values.split(',').map(Number).forEach(n=>coding.add(`${chapter}.${n}`));
add(1,'2,3,7,8,11,12,16,17,18,19,22,23,24,27,28,29,30,31,32,33,35,36,37,38,39,40,41,42,43,44,45,46');
const except=(chapter,total,excluded)=>{const omit=new Set(excluded.split(',').map(Number));for(let n=1;n<=total;n++)if(!omit.has(n))coding.add(`${chapter}.${n}`);};
except(2,97,'9,13,15,16,22,24,26,38,43,53,55,63,64,67,70,71,72,76,77');
except(3,82,'9,10,11,12,13,14,15,16,20,27,31,32,34,36,38,39,40,41,42,43,44,45,46,49,51,52,53,57,58,63,66,68');
except(4,80,'14,15,16,18,19,20,24,26,28,31,38,46,47,48,54,62,65,66,71,72,73,74');
except(5,52,'1,5,20,26,27,29,31,33,34,35,45,46,51');
/** These exercises modify a substantial reference implementation, kept as an editable companion file. */
export function workspace(number){const [chapter,n]=number.split('.').map(Number);return chapter>=4 ? chapter===5?'machine':n>=56?'query':n>=36?'amb':n>=26?'lazy':'strict' : null;}
export const solutions = {};
export function register(chapter, entries){for(const [n,solution] of Object.entries(entries))solutions[`${chapter}.${n}`]=solution;}

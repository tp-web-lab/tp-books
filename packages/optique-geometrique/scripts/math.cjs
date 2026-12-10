const katex = require("katex");
const input = JSON.parse(require("node:fs").readFileSync(0,"utf8"));
console.log(JSON.stringify(input.map(([tex,displayMode]) => {
 const result = katex.renderToString(tex,{displayMode,output:"mathml",strict:"ignore"});
 // In W1.3 KaTeX nests the overscript inside an operator token.
 return result.replace(
   "<mo><mover><mo><mo>=</mo></mo><mtext>def</mtext></mover></mo>",
   "<mover><mo>=</mo><mtext>def</mtext></mover>"
 ).match(/<math[\s\S]*?<\/math>/)[0];
})));

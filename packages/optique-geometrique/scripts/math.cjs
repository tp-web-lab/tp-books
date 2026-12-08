const katex = require("katex");
const input = JSON.parse(require("node:fs").readFileSync(0,"utf8"));
console.log(JSON.stringify(input.map(([tex,displayMode]) => {
 const result = katex.renderToString(tex,{displayMode,output:"mathml",strict:"ignore"});
 return result.match(/<math[\s\S]*?<\/math>/)[0];
})));

import './decode.mjs';
import fs from 'node:fs';
import vm from 'node:vm';
import {parse} from 'acorn';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),root=new URL('../',import.meta.url);
const read=p=>fs.readFileSync(new URL(p,root),'utf8');
const pages=JSON.parse(read('reports/content.json'));
const helpers=new Map();
const primitives=`
function pair(x,y) { return [x,y]; }
function is_pair(x) { return Array.isArray(x) && x.length === 2; }
function head(p) { if (!is_pair(p)) throw new Error('head expects a pair'); return p[0]; }
function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }
function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }
function is_null(x) { return x === null; }
function set_head(p,x) { p[0]=x; }
function set_tail(p,x) { p[1]=x; }
function is_number(x) { return typeof x === 'number'; }
function is_string(x) { return typeof x === 'string'; }
function is_boolean(x) { return typeof x === 'boolean'; }
function is_function(x) { return typeof x === 'function'; }
function is_undefined(x) { return x === undefined; }
function is_array(x) { return Array.isArray(x); }
function array_length(x) { return x.length; }
function arity(f) { return f.length; }
function char_at(s,n) { return s[n]; }
function stringify(x) { return typeof x === 'string' ? x : JSON.stringify(x); }
function display(x) { console.log(x); return x; }
function error(x,message='') { throw new Error(message + ' ' + stringify(x)); }
function runtime() { return Date.now(); }
function stream_tail(s) { return tail(s)(); }
function list_to_vector(xs) { const a=[]; for (;xs !== null;xs=tail(xs)) a.push(head(xs)); return a; }
function apply_in_underlying_javascript(f,args) { return f(...list_to_vector(args)); }
function get_time() { return Date.now(); }
`;
function add(code){for(const n of parse(code,{ecmaVersion:'latest'}).body){if(n.type==='FunctionDeclaration')helpers.set(n.id.name,code.slice(n.start,n.end));}}
add(primitives);
for(const name of ['list','stream']){const context={exports:{}};vm.runInNewContext(read(`source/runtime/${name}.prelude.js`),context);add(context.exports[name+'Prelude']);}
for(const name of Object.getOwnPropertyNames(Math)){helpers.set('math_'+name,`const math_${name} = Math.${name};`);}
function identifiers(node,set=new Set()){if(!node||typeof node!=='object')return set;if(node.type==='Identifier')set.add(node.name);for(const v of Object.values(node)){if(Array.isArray(v))v.forEach(x=>identifiers(x,set));else if(v&&typeof v==='object')identifiers(v,set);}return set;}
function localize(code){const ast=parse(code,{ecmaVersion:'latest'}),declared=new Set();for(const n of ast.body){if(n.id)declared.add(n.id.name);for(const d of n.declarations||[])if(d.id.type==='Identifier')declared.add(d.id.name);}const needed=new Set();function visit(name){if(declared.has(name)||needed.has(name)||!helpers.has(name))return;needed.add(name);for(const id of identifiers(parse(helpers.get(name),{ecmaVersion:'latest'})))if(id!==name)visit(id);}identifiers(ast).forEach(visit);return (needed.size?'// Prerequisites used by this example (explicit local definitions).\n'+[...needed].map(n=>helpers.get(n)).join('\n\n')+'\n\n':'')+code;}
function split(code){code=code.replace(/^\/\/ SICP JS[^\n]*\n/,'').trim();const ast=parse(code,{ecmaVersion:'latest'}),last=ast.body.at(-1);if(last?.type==='ExpressionStatement')return {source:code.slice(0,last.start).trim(),query:code.slice(last.expression.start,last.expression.end)};if(last?.type==='VariableDeclaration'&&last.declarations.at(-1).id.type==='Identifier')return {source:code,query:last.declarations.at(-1).id.name};return null;}
let count=0;function walk(nodes,pageid){for(const n of nodes||[]){if(n.code){try{n.code=n.code.replace(/(\/\/[^\n]*?)\$\\texttt\{([^{}]*)\}\$/g,'$1$2');if(pageid==='1.3.1'&&String(n.id)==='14')n.code=n.code.replace('integral(cube, 0, 1, 0.002)','integral(cube, 0, 1, 0.001)').replace('// dare to try 0.001 with in browser?','');const p=split(n.code);if(p){const combined=localize(p.source+'\n'+p.query+';');const s=split(combined);n.prepared=s;const stdout=[];let started=performance.now();try{const result=vm.runInNewContext(s.source+'\n'+s.query,{console:{log:(...v)=>stdout.push(v.map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' '))}},{timeout:100});let serial;try{serial=JSON.stringify(result)}catch{}n.check={status:'executed',ms:performance.now()-started,result:serial,output:stdout.slice(0,30),resultType:typeof result};}catch(e){n.check={status:'not-executable',ms:performance.now()-started,error:String(e),output:stdout.slice(0,10)};}}}catch(e){n.check={status:'syntax-error',error:String(e)};}count++;}walk(n.child,pageid);walk(n.solution,pageid);walk(n.captionBody,pageid);}}
pages.forEach(p=>walk(p.nodes,p.id));fs.writeFileSync(new URL('reports/content.json',root),JSON.stringify(pages,null,2)+'\n');console.log(`Prepared ${count} programs with explicit local prerequisites`);

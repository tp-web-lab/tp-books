import {supportsTracer} from './tracer-candidates.mjs';
import {numberBookExercises} from './exercise-numbering.mjs';
import {numberBookSections} from "./section-numbering.mjs";
import {numberBookFigures} from "./figure-numbering.mjs";
import {decorateBookPages} from './page-navigation.mjs';
import {generateExercises} from "./exercises.mjs";
import {buildIndexCatalog} from './index-catalog.mjs';
import {indexKey} from './index-source.mjs';
import {adaptExecution} from './execution-adaptations.mjs';
import {mathMarkup} from './math-markup.mjs';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const root=fileURLToPath(new URL('../',import.meta.url));
mkdirSync(`${root}public/docs/examples`,{recursive:true});
const figureOccurrences=new Map();
export const source=readFileSync(`${root}.generated/sicp-linked.md`,'utf8');
export function forms(code) {
 const out=[]; let start=-1,depth=0,string=false,escape=false,comment=false;
 for(let i=0;i<code.length;i++){
  const c=code[i];
  if(comment){if(c==='\n')comment=false;continue;}
  if(string){if(escape)escape=false;else if(c==='\\')escape=true;else if(c==='"')string=false;continue;}
  if(c===';'){comment=true;continue;}
  if(start<0){if(/\s/.test(c))continue;start=i;}
  if(c==='"')string=true;
  else if(c==='(')depth++;
  else if(c===')'){depth--;if(depth<0)throw Error('Unbalanced parentheses');}
  if(depth===0 && !string && (c===')'||i===code.length-1||/\s/.test(code[i+1]))){out.push(code.slice(start,i+1));start=-1;}
 }
 if(depth||string)throw Error('Incomplete Scheme expression');
 return out;
}
const blocks=[...source.matchAll(/^```([^\n]*)\n([\s\S]*?)^```[ \t]*$/gm)].map((m,i)=>({id:i,start:m.index,end:m.index+m[0].length,kind:m[1].trim(),code:m[2].trim(),line:source.slice(0,m.index).split('\n').length}));
const definitionName=s=>s.match(/^\(define\s+(?:\(\s*)?([^\s()]+)/)?.[1];
const definitions=[];
for(const b of blocks){try{for(const code of forms(b.code)){const name=definitionName(code);if(name)definitions.push({...b,name,code});}}catch{}}
const officialSnippets=JSON.parse(readFileSync(`${root}source/snippets.json`,'utf8'));
const normalizeCode=s=>s.replace(/\s+/g,' ').trim();
const recovered=JSON.parse(readFileSync(`${root}source/pdf-definitions.json`,'utf8'));
const names=new Set(definitions.map(x=>x.name));
const tokens=code=>(code.replace(/;[^\n]*/g,'').replace(/"(?:\\.|[^"\\])*"/g,'').match(/[^\s()'`,]+/g)||[]);
// The source has unlabelled output blocks. Only pair adjacent input/output,
// never execute a known output again as the following query.
const pairs=[];
for(let i=0;i<blocks.length-1;i++){
 const a=blocks[i],b=blocks[i+1];
 if(a.kind!=='scheme'||b.kind!=='text'||source.slice(a.end,b.start).trim())continue;
 try {if(!forms(a.code).length)continue;}catch{continue;}
 pairs.push({input:a,result:b});i++;
}
const groups=[];
for(const pair of pairs){const prev=groups.at(-1);if(prev&&!source.slice(prev.at(-1).result.end,pair.input.start).trim())prev.push(pair);else groups.push([pair]);}
// Primitive reimplementations are local teaching experiments, not global overrides.
const primitive=new Set('and or else if cond begin define define-syntax syntax-rules lambda let let* letrec set! quote quasiquote unquote delay force do case + - * / = < > <= >= cons car cdr set-car! set-cdr! list map length append reverse list-ref for-each abs remainder modulo expt gcd read display newline write not equal? eq? eqv? apply eval'.split(' '));
const aliases={
 'cons-stream': '(define-syntax cons-stream (syntax-rules () ((_ head tail) (cons head (delay tail)))))',
 'stream-car':'(define (stream-car s) (car s))',
 'stream-cdr':'(define (stream-cdr s) (force (cdr s)))',
 'stream-null?':'(define (stream-null? s) (null? s))',
 'the-empty-stream':"(define the-empty-stream '())",
nil:"(define nil '())",true:'(define true #t)',false:'(define false #f)',inc:'(define (inc x) (+ x 1))',dec:'(define (dec x) (- x 1))',runtime:'(define (runtime) (Date.now))'};
function ast(code){
 const ts=code.match(/;[^\n]*|"(?:\\.|[^"\\])*"|[()'`,]|[^\s()'`,]+/g)?.filter(t=>!t.startsWith(';'))||[];
 let i=0;
 function read(){const t=ts[i++];if(t==='('){const a=[];while(i<ts.length&&ts[i]!==')')a.push(read());if(ts[i++]!==')')throw Error('Incomplete expression');return a;}if(t==="'")return ['quote',read()];if(t==='`')return ['quasiquote',read()];return t;}
 const result=[];while(i<ts.length)result.push(read());return result;
}
function free(code){
 const result=new Set();
 function walk(x,bound=new Set()){
  if(!Array.isArray(x)){if(typeof x==='string'&&!bound.has(x)&&!/^[-+]?([0-9]|\.[0-9])|^["#]/.test(x))result.add(x);return;}
  const [op,...rest]=x;
  if(op==='quote'||op==='quasiquote')return;
  if(op==='define'){
   const [name,...body]=rest;const b=new Set(bound);
   if(Array.isArray(name)){for(const n of name)b.add(n);}else b.add(name);
   for(const expr of body)if(Array.isArray(expr)&&expr[0]==='define')b.add(Array.isArray(expr[1])?expr[1][0]:expr[1]);
   for(const expr of body)walk(expr,b);return;
  }
  if(op==='lambda'){
   const b=new Set(bound);for(const n of Array.isArray(rest[0])?rest[0]:[rest[0]])b.add(n);
   for(const expr of rest.slice(1))walk(expr,b);return;
  }
  if(['let','let*','letrec'].includes(op)){
   const b=new Set(bound);let bindings=rest[0],body=rest.slice(1);
   if(typeof bindings==='string'){b.add(bindings);bindings=rest[1];body=rest.slice(2);}
   for(const pair of bindings||[]){if(Array.isArray(pair)){walk(pair[1],op==='let'?bound:b);b.add(pair[0]);}}
   for(const expr of body)if(Array.isArray(expr)&&expr[0]==='define')b.add(Array.isArray(expr[1])?expr[1][0]:expr[1]);
   for(const expr of body)walk(expr,b);return;
  }
  const b=new Set(bound);
  for(const e of x)if(Array.isArray(e)&&e[0]==='define')b.add(Array.isArray(e[1])?e[1][0]:e[1]);
  for(const e of x)walk(e,b);
 }
 for(const tree of ast(code))walk(tree);
 return result;
}
function program(group){
 const position=group[0].input.start;const selected=new Map();const visiting=new Set();
 const local=group.flatMap(p=>forms(p.input.code)).filter(definitionName);
 const locals=new Set(local.map(definitionName));
 function visit(name){
  if(visiting.has(name)||selected.has(name)||locals.has(name)||primitive.has(name))return;
  const eligible=definitions.filter(d=>d.name===name&&!/\?\?|\.\.\./.test(d.code));
  const section=[...source.slice(0,position).matchAll(/^#{1,2} .+$/gm)].at(-1)?.index??0;
  const end=source.slice(position).search(/^#{1,2} .+$/m);
  const same=eligible.filter(d=>d.start>=section&&d.start<(end<0?source.length:position+end));
  const d=same.filter(d=>d.start<position).at(-1)??same.find(d=>d.start>=position)??eligible.filter(d=>d.start<position).at(-1);
  if(!d){
   if(aliases[name])selected.set(name,{code:aliases[name]});
   else {const pdf=recovered.find(d=>d.name===name);if(pdf){visiting.add(name);for(const dep of free(pdf.code))visit(dep);selected.set(name,{code:`; Restored from the supplied PDF, page ${pdf.page}.\n${pdf.code}`});visiting.delete(name);}}
   return;
  }
  visiting.add(name);
  for(const dep of free(d.code))visit(dep);
  selected.set(name,d);visiting.delete(name);
 }
 for(const p of group)for(const token of free(p.input.code))visit(token);
 for(const d of local)for(const token of free(d))visit(token);
 const official=[];const seen=new Set();
 function include(name){if(seen.has(name))return;seen.add(name);const snippet=officialSnippets.find(s=>s.name===name&&!s.excluded);if(!snippet)return;for(const dep of snippet.requires)include(dep);official.push(snippet.code);}
 for(const pair of group.slice(0,1)){const snippet=officialSnippets.find(s=>!s.excluded&&normalizeCode(s.code)===normalizeCode(pair.input.code));if(snippet)for(const name of snippet.requires)include(name);}
 for(const code of official)for(const name of free(code))visit(name);
 return [...[...selected.values()].map(d=>d.code),...official,...local].filter((code,i,all)=>all.indexOf(code)===i).join('\n\n');
}
const headings=[...source.matchAll(/^(#{1,2}) (.+)$/gm)];
const slug=s=>s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const pages=headings.map((m,i)=>({title:m[2],level:m[1].length,start:m.index,end:headings[i+1]?.index??source.length,file:`${String(i+1).padStart(2,'0')}-${slug(m[2])}.md`}));
const attr=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('\n','&#10;');
mkdirSync(`${root}public/docs`,{recursive:true});
const corrections=[];
const pdfSections=JSON.parse(readFileSync(`${root}source/pdf-sections.json`,'utf8'));
const manifest=[];
const bibliography=JSON.parse(readFileSync(`${root}bibliography.json`,'utf8'));
const citedBibliographyKeys=new Set(bibliography.citations.map(c=>c.key));
const bibliographyByKey=new Map(bibliography.entries.map(entry=>[entry.key,entry]));
const missing=[...new Set(bibliography.citations.map(c=>c.key).filter(key=>!bibliographyByKey.has(key)))];
if(missing.length)throw Error('Missing bibliography definitions: '+missing.join(', '));
const indexCatalog=buildIndexCatalog(JSON.parse(readFileSync(`${root}index-records.json`,'utf8')));
const indexEntries=new Map(indexCatalog.entries.map(entry=>[entry.ref,entry]));
const indexBlock=entry=>{
 const attributes={ref:entry.ref,title:entry.title,'sort-key':entry.sortKey};
 if(entry.parent)attributes.parent=entry.parent;
 for(const [key,attribute] of [['see','see'],['seeAlso','see-also']])if(entry[key].length)attributes[attribute]=JSON.stringify(entry[key].map(t=>({ref:t.ref??t.label,label:t.label})));
 return `::: tp-index {${Object.entries(attributes).map(([key,value])=>{
  if(key==='see'||key==='see-also')return `${key}='${value.replaceAll("'", "\\u0027")}'`;
  const quote=value.includes('"')?"'":'"';
  if(value.includes(quote))throw Error('Index attribute requires mixed quoting: '+value);
  return `${key}=${quote}${value}${quote}`;
 }).join(' ')}}\n:::`;
};
const indexOccurrences=[];
const bibliographyBlock=entry=>`::: tp-biblio {ref="${attr(entry.key)}" label="${attr(entry.label)}" id="bib-${entry.key.toLowerCase()}"}\n${entry.content}\n:::`;

for(const page of pages){
 let text=source.slice(page.start,page.end);
 const occurrences=indexCatalog.records.filter(r=>r.offset!==undefined&&r.offset>=page.start&&r.offset<page.end).map(r=>({...r,position:r.offset-page.start,ref:indexKey(r.parts.map(p=>p.title))}));
 const items=groups.filter(g=>g[0].input.start>=page.start&&g.at(-1).result.end<=page.end);
 for(const group of items.toReversed()){
  const id=`example-${String(groups.indexOf(group)+1).padStart(3,'0')}`;
  let code=program(group);
  const queries=group.flatMap(p=>forms(p.input.code).filter(x=>!definitionName(x)));
  let q=queries.length===1?queries[0]:`(begin\n${queries.slice(0,-1).map(x=>`  (let ((result ${x})) (if (not (eq? result #void)) (begin (write result) (newline))))`).join('\n')}\n  ${queries.at(-1)}\n)`;
  if(q.includes('\n') || (q.includes("'")&&q.includes('"'))){code+='\n\n; Run the successive queries in the order shown in the book.\n(define (run-example)\n  '+q+'\n)';q='(run-example)';}
  let queryAttribute=q.includes('"')?`'${q}'`:`"${q}"`;
  const expected=group.map(p=>p.result.code).join('\n');
  const context=[...source.slice(page.start,group[0].input.start).matchAll(/^(?:#{3,} .+|\*\*Exercise ([0-9.]+)\*\*)/gm)].at(-1);
  const exercise=context?.[1]?.replace(/\.$/,'')??null;
  const item={id,exercise,page:page.file,line:group[0].input.line,program:code,query:q,expected,pairs:group.length};
  adaptExecution(item,{definitions,forms,group});code=item.program;q=item.query;
  if(q.includes("\n")||(q.includes("\"")&&q.includes("'"))){code+="\n(define (run-adapted-example) "+q+")";q="(run-adapted-example)";item.program=code;item.query=q;}
  if(!code.trim()){code="; No supporting definitions are needed for this example.\n; Run the query shown in the interpreter.";item.program=code;}
  queryAttribute=q.includes("\"")?`'${q}'`:`"${q}"`;manifest.unshift(item);
  writeFileSync(`${root}public/docs/examples/${id}.scm`,code+"\n");
  const replacement=`::: tp-scheme {mode="simple" id="${id}" title="Example ${Number(id.slice(8))}" filename="${id}.scm" src="examples/${id}.scm"${supportsTracer(item)?" tracer":""} query=${queryAttribute}}\n:::\n\n<details>\n<summary>Expected result in the source</summary>\n\n\`\`\`text\n${expected}\n\`\`\`\n\n</details>`;
  const begin=group[0].input.start-page.start,end=group.at(-1).result.end-page.start;
  for(const occurrence of occurrences){if(occurrence.position>=end)occurrence.position+=replacement.length-(end-begin);else if(occurrence.position>=begin)occurrence.position=begin;}
  text=text.slice(0,group[0].input.start-page.start)+replacement+text.slice(group.at(-1).result.end-page.start);
 }
 // Attach metadata outside literal code/math and link syntax; never change runnable source.
 const protectedBlocks=[...text.matchAll(/^```[^\n]*\n[\s\S]*?^```[ \t]*$/gm),...text.matchAll(/^::: tp-scheme [\s\S]*?^:::[ \t]*$/gm)];
 const protectedInline=[...text.matchAll(/^\[\^\d+-\d+\]: /gm),...text.matchAll(/`[^`\n]+`|(?<!\\)\$(?:\\.|[^$\n])+\$|!?\[[^\]\n]*\]\([^\n)]*\)/g)];
 const insertions=new Map();
 for(const occurrence of occurrences){
  let position=occurrence.position,block=false;
  const literal=protectedBlocks.find(m=>position>=m.index&&position<=m.index+m[0].length);
  if(literal){position=literal.index;block=true;}else{const inline=protectedInline.find(m=>position>m.index&&position<m.index+m[0].length);if(inline)position=inline.index+inline[0].length;}
  const marker=`:tp-ref:{href="!${occurrence.ref}" silent id="${occurrence.id}"${occurrence.range?` data-index-range="${occurrence.range}"`:''}}`;
  if(/<\/(?:details|summary|div|figure)>\s*$/.test(text.slice(Math.max(0,position-60),position)))block=true;
  const existing=insertions.get(position)??{markers:[],block:false};existing.markers.push(marker);existing.block ||= block;insertions.set(position,existing);
  indexOccurrences.push({id:occurrence.id,ref:occurrence.ref,page:page.file,range:occurrence.range,source:occurrence.source,contexts:occurrence.contexts});
 }
 for(const [position,insertion] of [...insertions].sort((a,b)=>b[0]-a[0]))text=text.slice(0,position)+(insertion.block?'\n\n':'')+insertion.markers.join('')+(insertion.block?'\n\n':'')+text.slice(position);
 const localIndexKeys=new Set();
 for(const occurrence of occurrences){let entry=indexEntries.get(occurrence.ref);while(entry){localIndexKeys.add(entry.ref);entry=indexEntries.get(entry.parent);}}
 text+='\n\n'+[...localIndexKeys].map(key=>indexBlock(indexEntries.get(key))).join('\n\n');
 for(const c of corrections)text=text.replace(c.before,c.after);
 // Keep the printed chapter-local note numbers when splitting the book.
 text=text.replace(/^\[\^(\d+)-(\d+)\]: ([^\n]*(?:\n(?:    [^\n]*|(?=\n    )[^\n]*))*)/gm,(_all,chapter,number,body)=>
  `::::: tp-note {ref="${chapter}-${number}" number="${number}" id="note-${chapter}-${number}"}\n${body.replace(/^    /gm,'').trim()}\n:::::`);
 text=text.replace(/\[\^(\d+)-(\d+)\]/g,(_all,chapter,number)=>`:tp-ref:{href="^${chapter}-${number}"}`);
 if(text.includes("::::: tp-note"))text+='\n\n## Notes on this page\n\n::: tp-listof {selector="tp-note"}\n:::\n';
 const cited=[...new Set([...text.matchAll(/:tp-ref:\{href="@([^"]+)"/g)].map(m=>m[1]))];
 if(page.title==='References'){
  text='# References\n\nThis bibliography collects the entries from every page and links back to their citations.\n\n'+bibliography.entries.filter(entry=>!citedBibliographyKeys.has(entry.key)).map(bibliographyBlock).join('\n\n')+'\n\n::: tp-global-listof {selector="tp-biblio" merge}\n:::\n';
 } else if(cited.length){
  text+='\n\n## References on this page\n\n'+cited.map(key=>bibliographyBlock(bibliographyByKey.get(key))).join('\n\n')+'\n\n::: tp-listof {selector="tp-biblio"}\n:::\n';
 }
 text=text.replace(/<!--tp-figure:([\d.]+)-->([\s\S]*?)<!--\/tp-figure-->/g,(_all,number,body)=>{
  const captionMarker=`**Figure ${number}.**`;
  const position=body.lastIndexOf(captionMarker);
  if(position<0)throw Error(`Missing figure caption: ${number}`);
  const count=(figureOccurrences.get(number)??0)+1;figureOccurrences.set(number,count);
  const id=`sicp-figure-${number.replaceAll('.','-')}${count>1?'-'+count:''}`;
  return `\n\n:::::::: figure {id="${id}" data-sicp-figure}\n${body.slice(0,position).trim()}\n\n::::::: figcaption\n${body.slice(position).trim()}\n:::::::\n::::::::\n\n`;
 });
 text=text.replace(/^\*\*Exercise (\d+\.\d+)\.\*\*/gm,(_all,number)=>
  `:strong:\`Exercise ${number}.\`{id="sicp-exercise-${number.replace('.','-')}" title="Exercise ${number}" data-sicp-exercise}`);
 text=mathMarkup(text);
 text=text.replaceAll("https://sicp.sourceacademy.org/", "docs/");
 const pdf=pdfSections.find(p=>p.heading===page.title);
 if(pdf)text=text.replace(/^(#+ .+)$/m,`$1\n\n[Original PDF · page ${pdf.pdfPage}](original/sicp.pdf#page=${pdf.pdfPage})`);
 page.title=corrections.find(c=>c.before===`${'#'.repeat(page.level)} ${page.title}`)?.after.replace(/^#+ /,'')??page.title;
 writeFileSync(`${root}public/docs/${page.file}`,'---\nmath: latexmath\n---\n\n'+text.trim()+'\n');
}
writeFileSync(`${root}public/docs/notes.md`, '# Notes\n\nThe original notes are collected by section below. Each note retains its chapter-local number and a link to its page of origin. The same notes are available beside their references as tooltips and in the notes list on each reading page.\n\n::: tp-global-listof {selector="tp-note"}\n:::\n');
writeFileSync(`${root}public/docs/figures.md`, '# List of figures\n\nFigures are grouped by their original section in initially closed accordions. Each entry preserves its number and caption and links to the original figure. Images appear as thumbnails; figures containing code or tables retain that content.\n\n::: tp-global-listof {selector="figure[data-sicp-figure]"}\n:::\n');
writeFileSync(`${root}public/docs/exercises.md`, '# List of exercises\n\nExercises are grouped by section in initially closed accordions. Each number links directly to the original exercise in the book.\n\n::: tp-global-listof {selector="strong[data-sicp-exercise]"}\n:::\n');
const definedIndexKeys=new Set(indexOccurrences.flatMap(o=>{const keys=[];let entry=indexEntries.get(o.ref);while(entry){keys.push(entry.ref);entry=indexEntries.get(entry.parent);}return keys;}));
writeFileSync(`${root}public/docs/index.md`, '# Index\n\nEach letter has its own initially closed accordion, with non-letter terms under Symbols. This alphabetical index preserves the original terms, subentries and “see / see also” cross-references. Occurrence links are grouped by section and lead to the indexed passages, including notes and code examples. Printed page ranges are represented by links to their original start and end.\n\n'+indexCatalog.entries.filter(e=>!definedIndexKeys.has(e.ref)).map(indexBlock).join('\n\n')+'\n\n::: tp-global-listof {selector="tp-index" merge group-by="letter"}\n:::\n');
writeFileSync(`${root}index-catalog.json`,JSON.stringify({...indexCatalog,records:undefined,occurrences:indexOccurrences},null,2)+'\n');
manifest.sort((a,b)=>a.line-b.line);
const exampleSections=pages.map(page=>({page,items:manifest.filter(item=>item.page===page.file)})).filter(section=>section.items.length);
writeFileSync(`${root}public/docs/examples.md`, '# List of examples\n\nInteractive examples are grouped by reading section in initially closed accordions. Each entry shows its query and links to its interpreter in the book and to its Scheme source file. Hover over or focus a filename to preview its code. Move into the preview to scroll long files; click the filename to open the complete file separately. Example numbers identify this interactive edition, not the original book.\n\n'+exampleSections.map(({page,items})=>`::: tp-accordion\n${page.title}\n:\n${items.map(item=>`  - [Example ${Number(item.id.slice(8))}](${page.file}#${item.id}) — Query: \`${item.query}\` — [${item.id}.scm](docs/examples/${item.id}.scm){target="_blank" rel="noopener" data-sicp-source-preview}`).join('\n')}\n:::`).join('\n\n')+'\n');

writeFileSync(`${root}public/docs/sidebar.md`,'- [Introduction](cover.md)\n'+pages.map(p=>`${p.level===2?'  ':''}- [${p.title}](${p.file})`).join('\n')+'\n- [Notes](notes.md)\n- [List of figures](figures.md)\n- [List of exercises](exercises.md)\n- [List of examples](examples.md)\n- [Index](index.md)\n');
writeFileSync(`${root}examples.json`,JSON.stringify(manifest,null,2)+'\n');
writeFileSync(`${root}pages.json`,JSON.stringify(pages,null,2)+'\n');
writeFileSync(`${root}public/docs/cover.md`, `# Structure and Interpretation of Computer Programs

Harold Abelson and Gerald Jay Sussman, with Julie Sussman.

## Read and experiment

This book explores procedural and data abstraction, state, interpreters and compilation using Scheme. Start with [The Elements of Programming](07-1-1-the-elements-of-programming.md), or use the navigation menu to choose a chapter.

Interactive examples let you edit the program and try a query. Press **Return** in the query field to execute; **Shift+Return** is equivalent. If you changed the program, it is reloaded before the query. Nothing runs automatically. The printed result from the book remains available for comparison.

Where available, use **Trace execution** next to the query to inspect the program step by step. The drawer shows the source, variables, calls and shared objects; close it to return to the book. Next follows the highlighted expressions and groups consecutive steps with no visible change.

## Find your way

- [List of examples](examples.md): queries, editable examples and their Scheme source files.
- [List of exercises](exercises.md): exercises grouped by section.
- [List of figures](figures.md): figures, captions and links to the text.
- [Notes](notes.md), [References](33-references.md) and [Index](index.md).

[Read the original PDF](original/sicp.pdf).

## Attribution

The original text is by Harold Abelson and Gerald Jay Sussman, with Julie Sussman. The source archive is maintained by Source Academy. Figures credit Andres Raba, Martin Henz and Tobias Wrigstad. The supplied PDF’s copyright page (page 4) specifies CC BY-NC-SA 4.0 for the publication, CC BY-SA 4.0 for the underlying text and figures, and GPLv3 for Scheme programs. Those notices apply to the retained material; TP adaptations are identified separately. See NOTICE.md in the repository for links and attribution.
`);
console.log(`${pages.length} pages; ${pairs.length} query/result pairs grouped into ${manifest.length} interpreters.`);

generateExercises(pages,forms);
numberBookFigures();

decorateBookPages();
numberBookSections();

numberBookExercises();

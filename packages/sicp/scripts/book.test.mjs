import {expandExerciseSources} from "./exercise-files.mjs";
import test from 'node:test';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {Worker} from 'node:worker_threads';
const root=new URL('../',import.meta.url);
const read=p=>expandExerciseSources(readFileSync(new URL(p,root),'utf8'),root);
const pages=JSON.parse(read('pages.json')),examples=JSON.parse(read('examples.json'));
test('Every level-one and level-two section has a page and navigation entry',()=>{
 assert.equal(pages.length,[...read('source/sicp-canonical.md').matchAll(/^#{1,2} .+$/gm)].length);
 for(const p of pages){assert.ok(existsSync(new URL(`public/docs/${p.file}`,root)));assert.ok(read('public/docs/sidebar.md').includes(`](${p.file})`));}
});
test('Every detected example is editable in simple mode and retains the expected output',()=>{
 for(const e of examples){const text=read(`public/docs/${e.page}`);assert.ok(text.includes(`mode="simple" id="${e.id}"`),e.id);assert.ok(text.includes(e.expected),e.id);assert.ok(e.query.trim());}
 assert.equal(new Set(examples.map(e=>e.id)).size,examples.length);
});
test('Adjacent size queries share definitions and execution order',()=>{
 const e=examples.find(e=>e.expected==='2\n10');assert.equal(e.pairs,2);assert.match(e.program,/\(define size 2\)/);assert.equal(e.expected,'2\n10');assert.ok(e.program.indexOf('result size')<e.program.indexOf('(* 5 size)'));
});
for(const id of ['example-001','example-004','example-008','example-013','example-019','example-022']){
 test(`${id}: actual isolated Scheme execution`,{timeout:20000},async()=>{
  const e=examples.find(e=>e.id===id);
  const result=await new Promise((resolve,reject)=>{
   const w=new Worker(new URL('evaluate-worker.mjs',import.meta.url),{workerData:e});
   const timer=setTimeout(()=>{w.terminate();reject(Error('Execution timeout'));},15000);
   w.once('message',r=>{clearTimeout(timer);w.terminate();resolve(r);});
   w.once('error',error=>{clearTimeout(timer);reject(error);});
  });
  assert.equal(result.error,undefined);assert.equal(result.actual.replace(/\s+/g,' ').trim(),e.expected.replace(/\s+/g,' ').trim());
 });
}
test('Audit covers every interpreter, including failures and differences',()=>{
 const results=JSON.parse(read('verification.json'));
 assert.deepEqual(results.map(r=>r.id),examples.map(e=>e.id));
 const audit=read('reports/audit.md');for(const r of results)assert.ok(audit.includes(`[${r.id}]`));
});

test('All local book illustrations exist',()=>{
 const assets=JSON.parse(read('source/assets.json'));
 for(const path of assets)assert.ok(existsSync(new URL('public/docs/'+path,root)),path);
});
test('Scheme-specific prose is retained, including the naming explanation',()=>{
 const text=read('source/sicp-canonical.md');
 assert.match(text,/computational objects/);
 assert.match(text,/identifies a \*variable\*/);
 assert.equal([...text.matchAll(/^\*\*Exercise [0-9.]+\*\*/gm)].length,357);
});

test('The original PDF is unchanged',()=>{
 const expected=JSON.parse(read('source/reference.json')).sha256;
 const actual=createHash('sha256').update(readFileSync(new URL('public/original/sicp.pdf',root))).digest('hex');
 assert.equal(actual,expected);
});
test('Every original note retains its number and local target',()=>{
 let count=0;
 for(const page of pages){
  const text=read('public/docs/'+page.file);
  for(const match of text.matchAll(/:tp-ref:\{href="\^(\d+-(\d+))"\}/g)){
   assert.ok(text.includes('ref="'+match[1]+'" number="'+match[2]+'" id="note-'+match[1]+'"'),match[1]);
   assert.match(text, /tp-listof \{selector="tp-note"\}/);
   count++;
  }
 }
 assert.equal(count,338);
});

import {mathMarkup} from './math-markup.mjs';
test('Math conversion preserves literal currency and protected Scheme code',()=>{
 const value='Bank1 has \\$25. Formula: $x^2$.\n```scheme\n(display "$25")\n```';
 const converted=mathMarkup(value);
 assert.ok(converted.includes('Bank1 has \\$25.'));
 assert.ok(converted.includes(':latexmath:`x^2`'));
 assert.ok(converted.includes('(display "$25")'));
});
test('Display math preserves row separators',()=>{
 const formula='\\[\\begin{array}{cc}a&b\\\\c&d\\end{array}\\]';
 const converted=mathMarkup(formula);
 assert.ok(converted.startsWith('\n\n```latexmath'));
 assert.ok(converted.includes('b\\\\c'));
});
test('Inline mathematical arguments are preserved',()=>{
 assert.ok(read('source/sicp-canonical.md').includes('`(transpose `$m$`)`'));
});
test('PDF-only layout and index metadata do not leak into reading pages',()=>{
 const text=pages.map(p=>read('public/docs/'+p.file)).join('\n');
 assert.ok(!text.includes('\\addtocontents'));
 assert.ok(!text.includes('operation-and-type tableimplementing'));
 assert.ok(!text.includes('value.\\\\[4pt]'));
});
test('Text conformity report covers current source and every section',()=>{
 const report=JSON.parse(read('text-verification.json'));
 assert.equal(report.sourceSha256,createHash('sha256').update(read('source/sicp-canonical.md')).digest('hex'));
 assert.equal(report.sections.length,pages.length);
 assert.equal(report.sections.reduce((n,s)=>n+s.unresolved,0),0);
 assert.equal(report.codeCounts.unresolved,0);
 assert.equal(Object.values(report.codeCounts).reduce((a,b)=>a+b,0),1424);
});

test('Notes appendix collects the original notes without merging their numbering',()=>{
 assert.match(read('public/docs/notes.md'), /tp-global-listof \{selector="tp-note"\}/);
 assert.match(read('public/docs/sidebar.md'), /\[Notes\]\(notes.md\)/);
 const definitions=pages.flatMap(page=>[...read('public/docs/'+page.file).matchAll(/::::: tp-note \{ref="([^"]+)"/g)].map(m=>m[1]));
 assert.equal(definitions.length,338);
 assert.equal(new Set(definitions).size,338);
});

test('The figure appendix preserves all original captions and unique figure anchors',()=>{
 const texts=pages.map(page=>read('public/docs/'+page.file));
 const ids=texts.flatMap(text=>[...text.matchAll(/:::::::: figure \{id="([^"]+)" data-sicp-figure\}/g)].map(m=>m[1]));
 assert.equal(ids.length,95);assert.equal(new Set(ids).size,95);
 assert.equal(texts.reduce((n,text)=>n+[...text.matchAll(/^::::::: figcaption$/gm)].length,0),95);
 const original=[...read('source/sicp-canonical.md').matchAll(/^\*\*Figure ([\d.]+)\.\*\*/gm)].map(m=>m[1]);
 const adapted=texts.flatMap(text=>[...text.matchAll(/^\*\*Figure ([\d.]+)\.\*\*/gm)].map(m=>m[1]));
 assert.deepEqual(adapted,original);
 assert.match(read('public/docs/figures.md'),/tp-global-listof \{selector="figure\[data-sicp-figure\]"\}/);
 assert.match(read('public/docs/sidebar.md'),/\[List of figures\]\(figures.md\)/);
 assert.ok(texts.every(text=>!text.includes('<!--tp-figure:')));
});

test('The exercise appendix preserves every exercise number and provides unique anchors',()=>{
 const original=[...read('source/sicp-canonical.md').matchAll(/^\*\*Exercise (\d+\.\d+)\.\*\*/gm)].map(m=>m[1]);
 const adapted=pages.flatMap(page=>[...read('public/docs/'+page.file).matchAll(/^:strong:`Exercise (\d+\.\d+)\.`\{id="([^"]+)" title="([^"]+)" data-sicp-exercise\}/gm)]);
 assert.equal(adapted.length,357);
 assert.deepEqual(adapted.map(m=>m[1]),original);
 assert.equal(new Set(adapted.map(m=>m[2])).size,357);
 for(const match of adapted){assert.equal(match[2],'sicp-exercise-'+match[1].replace('.','-'));assert.equal(match[3],'Exercise '+match[1]);}
 assert.match(read('public/docs/exercises.md'),/tp-global-listof \{selector="\[data-sicp-exercise\]"\}/);
 assert.match(read('public/docs/sidebar.md'),/\[List of exercises\]\(exercises.md\)/);
});

test('Interpreters load the complete verified programs from external Scheme files',()=>{
 for(const e of examples){
  const text=read(`public/docs/${e.page}`);
  assert.ok(text.includes(`src="examples/${e.id}.scm"`),e.id);
  assert.equal(read(`public/docs/examples/${e.id}.scm`),e.program+'\n',e.id);
  assert.ok(e.program.trim(),e.id+' source must not be empty');
  assert.ok(!text.includes(':::: script {type="tp/scheme"}'),e.page);
 }
});

test('The examples appendix groups every interpreter and its source by reading section',()=>{
 const text=read('public/docs/examples.md');
 const sections=pages.filter(p=>examples.some(e=>e.page===p.file));
 assert.equal([...text.matchAll(/^::: tp-accordion$/gm)].length,sections.length);
 assert.ok(!text.includes('open-indexes'));
 for(const page of sections)assert.ok(text.includes('\n'+page.title+'\n:\n'));
 for(const e of examples){
  assert.equal(text.split(`](${e.page}#${e.id})`).length-1,1,e.id);
  assert.equal(text.split(`](docs/examples/${e.id}.scm)`).length-1,1,e.id);
  const entry=text.split('\n').find(line=>line.includes(`](${e.page}#${e.id})`));
  assert.ok(entry.includes('Query: `'+e.query+'`'),e.id);
  assert.ok(read('public/docs/'+e.page).includes(`id="${e.id}"`));
  assert.ok(existsSync(new URL('public/docs/examples/'+e.id+'.scm',root)));
 }
 assert.match(read('public/docs/sidebar.md'),/\[List of examples\]\(examples.md\)/);
 assert.match(read('public/docs/cover.md'),/\[List of examples\]\(examples.md\)/);
});

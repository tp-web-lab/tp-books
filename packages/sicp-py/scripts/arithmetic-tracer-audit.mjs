import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
const selection=JSON.parse(readFileSync(new URL('./arithmetic-tracers.json',import.meta.url),'utf8'));
export function arithmeticTracerAudit(book,root,short=false){
 const selectionFile=short?'short-tracers.json':'arithmetic-tracers.json';
 const selection=JSON.parse(readFileSync(new URL('./'+selectionFile,import.meta.url),'utf8'));
 const prefix=short?'short-tracer':'arithmetic-tracer';
 const read=path=>JSON.parse(readFileSync(new URL(path,root),'utf8'));
 const examples=book==='sicp'?read('examples.json'):read('manifest.json').examples;
 const chosen=selection[book];
 const rows=['chrome','firefox','safari'].map(browser=>{
  const path=new URL(`reports/${prefix}-${browser}.json`,root);
  const report=existsSync(path)?JSON.parse(readFileSync(path,'utf8')):{results:[]};
  const current=report.results.filter(row=>{
   const item=examples.find(e=>e.id===row.id);
   if(!item||!chosen.some(x=>x.id===row.id))return false;
   const source=book==='sicp'?`examples/${item.id}.scm`:item.source;
   const hash=createHash('sha256').update(readFileSync(new URL('public/docs/'+source,root))).digest('hex');
   return row.sourceHash===hash&&row.query===item.query;
  });
  return {browser,...report,current};
 });
 const introduction=short ? (book==='sicp' ? 'Examples 019 and 020 now enable tracing of cosine and sine/cosine fixed points. Their results match the book. At this stage, the internal operation budget was 2,000,000 and the raw-event budget 2,000, with a 10-second Worker deadline. Later budget and storage changes are documented below. The complete 119-example recorder audit was refreshed: all 74 previously enabled examples still complete. Examples 010, 076 and 081 need the expanded event budget after intermediate-value instrumentation. At this stage, four further recorder successes (036, 082, 093, 095) were awaiting browser validation, with 76 enabled trace buttons. Their subsequent activation is documented below.' : 'Thirty-six additional short examples now enable tracing, bringing the Python selection to 96. They cover conditionals, lexical environments, exponentiation, divisibility, anonymous functions, rationals, intervals, lists, Huffman decoding, closures and finite streams. Source programs, queries and expected book results are unchanged. Printed results are checked separately from a function returning None.') : book==='sicp'?'The nine selected Scheme examples already had their trace buttons. They are retained and rechecked with intermediate-value recording; no additional Scheme interpreter was enabled in this selection.':'Twelve additional Python examples enable tracer: 1.1.1-9–14, 1.1.2-3–5, 1.1.2-8–9 and 1.1.3-1. Together with the previously enabled 1.1.1-15, these form a thirteen-example arithmetic selection. At this arithmetic-check stage, the Python tracer selection contained 60 examples; this focused rerun does not claim fresh checks of all other examples.';
 const cases=chosen.map(c=>{
  const item=examples.find(e=>e.id===c.id),host=book==='sicp'?item.id:'example-'+item.id;
  const values=short ? '`'+item.query.replace(/\s+/g,' ')+'`' : c.values?c.values.join(' → '):(c.checks||[]).map(([code,value])=>`\`${code}\` → ${value}`).join(', ');
  return `| [${item.id}](./${book}/#/${item.page}#${host}){target=_top} | ${values} |`;
 });
 return `\n## ${short?"Short examples and fixed-point traces":"Arithmetic expression traces"}\n\n${introduction}\n\n${short?"This selection extends tracing to short functional and data-structure examples.":"The selection illustrates operator precedence, parentheses, named numeric quantities and arithmetic procedure composition."} Literal-only queries and long numerical algorithms are outside this focused check. Program text, query text, book results and existing anchors are unchanged.\n\n| Example | ${short?"Original query":"Checked arithmetic values"} |\n| --- | --- |\n${cases.join('\n')}\n\n### Current browser verification\n\nEach check requires the tracer attribute in the generated reading page, loads its actual source file into the interpreter in simple mode and opens the visible trace button into a 75%-wide drawer. It verifies the expected final result, the recorded arithmetic values, source highlights (first, middle and last numeric expression for the short-example selection), Previous/Next navigation and JSON replay with Worker creation forbidden, in light and dark themes. Python final values also match the existing source-hashed independent CPython results. N-ary Scheme primitives are observed as one application, not rewritten into synthetic binary operations.\n\n| Browser | Version | Published examples passed | Time | Checked at |\n| --- | --- | ---: | ---: | --- |\n${rows.map(r=>`| ${r.browser} | ${r.version||'Not checked'} | ${r.current.filter(x=>x.passed&&x.published&&!r.probe).length} / ${chosen.length} | ${(r.current.reduce((n,x)=>n+x.milliseconds,0)/1000).toFixed(2)} s | ${r.checkedAt||'Not checked'} |`).join('\n')}\n\n${rows.map(r=>`[${r.browser} details](${book}-${prefix}-${r.browser}.json)`).join(', ')}. Reports retain source hashes, queries, observed values, timings and any failures. These measurements are observations, not performance guarantees. Older full-suite reports elsewhere in this audit retain their own scope and dates.\n\nReproduce from tp-books with \`${short?"SELECTION=scripts/short-tracers.json REPORT_PREFIX=short-tracer ":""}BROWSER=chrome|firefox|safari node packages/sicp-py/scripts/verify-arithmetic-tracers.mjs\`. The checked selection is maintained in \`packages/sicp-py/scripts/${selectionFile}\`. Python activation remains conditional on a matching successful report; regenerating the pages preserves those checks. Edited programs can still exceed recording limits or use unsupported features.\n`;
}

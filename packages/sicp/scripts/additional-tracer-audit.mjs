import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url);
export function additionalTracerAudit(){
 const read=p=>JSON.parse(readFileSync(new URL(p,root),'utf8'));
 const examples=read('examples.json');
 const selected=JSON.parse(readFileSync(new URL('../../sicp-py/scripts/additional-scheme-tracers.json',import.meta.url),'utf8')).sicp;
 const reports=['chrome','firefox','safari'].map(browser=>{
  const report=read(`reports/additional-tracer-${browser}.json`);
  const current=report.results.filter(row=>{
   const item=examples.find(x=>x.id===row.id);
   const hash=createHash('sha256').update(readFileSync(new URL(`public/docs/examples/${row.id}.scm`,root))).digest('hex');
   return selected.some(x=>x.id===row.id)&&row.sourceHash===hash&&row.query===item.query;
  });return {...report,current};
 });
 return `\n## Four additional Scheme traces\n\nExamples 036, 082, 093 and 095 are now enabled after checks in Chrome, Firefox and native Safari. At that stage SICP had 80 enabled traces out of 119 examples. No source, query, expected book result or recorder budget was changed for this activation.\n\n| Example | Demonstration | Expected outcome |\n| --- | --- | --- |\n| 036 | Counting change | 292 |\n| 082 | Conflicting connector values | Intentional Contradiction error, retaining 77 and 212 |\n| 093 | Metacircular evaluator: define append | M-Eval value: ok |\n| 095 | Lazy evaluator: define try | L-Eval value: ok |\n\nThe exception in 082 is part of the lesson, not a tracer failure. Verification requires exactly the final Contradiction exception and the two conflicting values; other exceptions and recording limits fail the check.\n\nChecks load each unchanged source into a simple interpreter, open its visible trace button in a 75%-wide drawer, compare the result with the book, inspect representative intermediate values and source highlights, navigate Previous/Next, and replay the complete saved JSON with Worker creation forbidden. The checks cover light and dark themes. The final campaign also requires tracer in the generated book markup.\n\n| Browser | Version | Published examples passed | Time | Checked at |\n| --- | --- | ---: | ---: | --- |\n${reports.map(r=>`| ${r.browser} | ${r.version} | ${r.current.filter(x=>x.passed&&x.published&&!r.probe).length} / 4 | ${(r.current.reduce((n,x)=>n+x.milliseconds,0)/1000).toFixed(2)} s | ${r.checkedAt} |`).join('\n')}\n\n${reports.map(r=>`[${r.browser} results](sicp-additional-tracer-${r.browser}.json)`).join(', ')}. Reports preserve source hashes, queries, expected-error status and measured durations. These are observations, not performance guarantees. At that stage, 39 examples remained disabled; later campaigns are documented separately.\n\nReproduce from tp-books: \`SELECTION=scripts/additional-scheme-tracers.json REPORT_PREFIX=additional-tracer BROWSER=chrome|firefox|safari node packages/sicp-py/scripts/verify-arithmetic-tracers.mjs\`.\n`;
}

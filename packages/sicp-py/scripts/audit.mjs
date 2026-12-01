import {arithmeticTracerAudit} from "./arithmetic-tracer-audit.mjs";
import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {compareExpected} from './compare.mjs';
const root=new URL('../',import.meta.url),read=p=>readFileSync(new URL(p,root),'utf8'),json=p=>JSON.parse(read(p));
execFileSync('python3',[new URL('scripts/verify-notation.py',root).pathname],{stdio:'pipe'});
const notation=json('reports/notation-audit.json');
const m=json('manifest.json'),native=json('reports/native.json'),nt=existsSync(new URL('reports/native-tests.json',root))?json('reports/native-tests.json'):[];
const examples=m.examples.filter(x=>x.source),exercises=m.exercises.filter(x=>x.programming),digest=p=>createHash('sha256').update(read('public/docs/'+p)).digest('hex');
const nativeRows=examples.map(e=>{const r=native.find(r=>r.kind==='example'&&r.id===e.id);const current=r?.sourceHash===digest(e.source)&&r.query===e.query;const comparison=e.expectedError?{passed:r?.error?.includes(e.expectedError)}:compareExpected((r?.stdout||'')+'\n'+(r?.display??r?.value??''),e.expected);return {id:e.id,current,passed:current&&comparison.passed&&(e.expectedError?true:r?.passed),milliseconds:r?.milliseconds,expected:e.expected!=null,intentional:!!e.expectedError,error:r?.error};});
const browserRows=[];
for(const browser of ['chrome','firefox','safari'])for(const kind of ['example','exercise']){
 const path=`reports/${browser}-${kind}.json`,report=existsSync(new URL(path,root))?json(path):{results:[]};
 const items=kind==='example'?examples:exercises;
 const rows=items.map(e=>{const r=report.results.find(r=>r.id===(e.id||e.number)),current=r?.sourceHash===digest(e.solution||e.source)&&(kind!=='example'||r.query===e.query)&&(kind!=='exercise'||r.testHash===digest(e.test));return {id:e.id||e.number,current,passed:current&&r.passed,milliseconds:r?.milliseconds,error:r?.error,solution:r?.solution,mutant:r?.mutant};});
 browserRows.push({browser,version:report.version||'not checked',kind,execution:report.execution||'fresh page and real component per case',passed:rows.filter(r=>r.passed).length,total:items.length,unverified:rows.filter(r=>!r.current).length,failed:rows.filter(r=>r.current&&!r.passed),milliseconds:rows.reduce((a,r)=>a+(r.milliseconds||0),0),rows});
}
const readingRows=['chrome','firefox','safari'].map(browser=>{const path=`reports/${browser}-reading.json`;const r=existsSync(new URL(path,root))?json(path):{results:[]};return {browser,...r};});
const adaptation=json('reports/adaptations.json'),tp=exercises.filter(x=>x.origin==='TP proposed solution');
const local=nt.filter(r=>{const e=exercises.find(e=>e.number===r.id);return e&&r.solutionHash===digest(e.solution)&&r.testHash===digest(e.test)});
let text=`# SICPy — adaptation and verification

This report describes the current generated files, not merely successful builds. Results with an obsolete source or test hash count as **unverified**.

## Source and scope

Source Academy’s Python edition of *Structure and Interpretation of Computer Programs*, adapted by Martin Henz from Abelson, Sussman and Sussman. Snapshot: [fb2c363abda45e26e174e6a22c771efde20962f0](https://github.com/source-academy/sicp/tree/fb2c363abda45e26e174e6a22c771efde20962f0). The original XML, generator, generated upstream exports and notices remain unchanged under \`source/\`.

The publication contains **${m.pages.length} chapter/section pages**, **${m.exercises.length} exercises**, **${examples.length} interactive examples**, and **${exercises.length} programming questions with unittest feedback**. The other ${m.exercises.length-exercises.length} exercises retain their reading/reasoning form. The upstream generator excludes unfinished section 3.2.6; chapters 4–5 are outside this edition’s current scope. References and original illustrations are retained.

## Adaptation method

- Structured upstream exports determine the text and section order. Paragraph anchors, cross-page references, figures and notes are preserved; executable results are never reused as source code.
- Each executable snippet has a standalone \`.py\` source, dependencies and an explicit query in \`tp-python mode="simple"\`.
- Each programming question has an external Markdown definition, a self-contained proposed solution, an explicit demonstration entry point \`run_exercise()\` and a local \`.test.py\` Feedback file. The starter exposes the demonstration contract; students supply the requested functions. Names ending in \`.py\` are quoted as inline code so Markdown does not turn them into web-domain links.
- ${tp.length} corrected or newly written solutions are labelled **TP proposed solution**; ${exercises.length-tp.length} executable upstream solutions retain **SICPy proposed solution**. The reference solutions are not loaded by the grader.
- Every displayed program contains its own required Python definitions. There is no wildcard import, runtime installer, bootstrap, or implicit SICP package. The generator selects only the required prerequisites from the preserved Apache-2.0 source; elementary pair accessors are written directly. Standard Python modules remain explicit imports when needed. The wheel is retained as source provenance only.
- HTML, CSS and interactive controls come from TP Components; technical adaptation information belongs here, not in the reading pages.

## Feedback scope

The initial unittest suite checks each demonstration’s returned value and printed output against a frozen CPython reference run, with tolerance for floating-point results. It also rejects an intentionally incorrect answer. The queens exercise also checks known counts for board sizes 0–5 and 8 (92 solutions for size 8). Timing measurements are excluded from exact output comparison.

These are **regression checks of demonstrations**, not exhaustive specification tests. They do not prove that an arbitrary implementation handles every input or has the required asymptotic complexity. Multi-case demonstrations cover intervals, transforms, arithmetic, circuits, streams and numerical integration; further independent property and boundary tests can strengthen this suite. Monte Carlo demonstrations use a fixed seed where necessary for repeatability.

[Reference observations](docs/sicp-py-test-oracles.json) · [Native execution details](docs/sicp-py-native.json)

## Execution results

| Verification | Passed/current total | Notes |
| --- | ---: | --- |
| CPython examples | ${nativeRows.filter(r=>r.passed).length}/${examples.length} | ${nativeRows.filter(r=>r.expected).length} explicit book outputs; ${nativeRows.filter(r=>r.intentional).length} intentional errors |
| CPython unittest | ${local.filter(r=>r.passed).length}/${exercises.length} | Correct solution accepted and wrong answer rejected |
${browserRows.map(r=>`| ${r.browser} ${r.version} — ${r.kind==='example'?'examples':'unittest'} | ${r.passed}/${r.total} | ${r.unverified} unverified; ${(r.milliseconds/1000).toFixed(1)} s cumulative |`).join('\n')}

Browser times include component startup and execution and are not directly comparable to native Python times. Bulk checks in Chrome, Firefox and Safari reuse one \`tp-python\` engine via its public \`run()\` method and create a fresh Python namespace/module for each program; this avoids recompiling WebAssembly hundreds of times. Separate UI checks exercise loading and submission through \`tp-python-interpreter-question\`. Safari means installed Safari through Apple’s WebDriver, not Playwright WebKit.

${browserRows.map(r=>`[${r.browser} ${r.kind} details](docs/sicp-py-${r.browser}-${r.kind}.json)`).join(' · ')}

## Reading pages

The complete pages are checked for their section title, loaded images, unavailable-page messages and MathJax error elements. This is a rendering smoke test, not a pixel-by-pixel comparison with the original. External exercise images and solution inclusions retain their own source-file context.

| Browser | Pages passed | Checked pages |
| --- | ---: | ---: |
${readingRows.map(r=>`| ${r.browser} | ${r.results.filter(x=>x.passed).length} | ${r.results.length}/${m.pages.length} |`).join('\n')}

${readingRows.map(r=>`[${r.browser} page details](docs/sicp-py-${r.browser}-reading.json)`).join(' · ')}

The question interface is additionally checked with exercises 1.2 and 3.73 in all three browsers: wrong answer rejected, solution accepted, and the included solution file expanded in the visible Solution panel. [Chrome](docs/sicp-py-chrome-includes-ui.json) · [Firefox](docs/sicp-py-firefox-includes-ui.json) · [Safari](docs/sicp-py-safari-includes-ui.json).

The collection integration check opens SICPy from home, executes an example inside the mounted book, follows TP Books and returns to the previous chapter, then checks audit downloads. [Integration evidence](docs/sicp-py-collection.json).

## Consecutive duplicate examples

${m.duplicates.length} consecutive examples with the same Python definitions and query, and no intervening explanation, have been merged. The first demonstration retains the expected output; the removed example IDs remain as anchors at the retained demonstration. Repetitions separated by explanatory text, or with different definitions, queries or expected outputs, remain distinct.

| Former example | Retained example |
| --- | --- |
${m.duplicates.map(a=>`| ${a.id} | ${a.kept} |`).join('\n')}

## Code and mathematical notation audit

The publication-wide check covers **${notation.counts.markdownFiles} Markdown files**, **${notation.counts.codeBlocks} fenced blocks**, **${notation.counts.inlineCodeSpans} inline code spans** and **${notation.counts.pythonFiles} Python files**, including raw-included solutions and feedback files. Current findings: **${notation.issues.length} unresolved issues**. [Detailed inventory](docs/sicp-py-notation-audit.json).

Corrections cover function/lambda/assignment templates, indexed identifiers, calls split by mathematical argument tags, logical expressions, stream comments, ellipses, and exercise placeholders. Missing expressions remain missing: they use Python ellipses, with an instruction to complete them. Descriptive omissions become comments. Intentional pseudo-Python (the declarative square-root definition), incomplete schematic patterns and numerical data sequences use text fences rather than misleading Python highlighting. The numerical and mathematical explanations outside code retain their mathematical rendering; a mathematical cost following a function name is separated by a space.

All Python-labelled fences are parsed, including their locally included source. This checks syntax, not executability of unfinished exercise templates. Python string literals are protected as data. The generator and regression checks distinguish mathematical notation from literal strings; the original source snapshots remain unchanged. Run the package test command or the verify:notation script to repeat this check.

## Conditional-expression notation

In section 1.1.6, schematic Python forms use ordinary identifiers (consequent_expression, p_1, e_1) instead of raw LaTeX inside code blocks or mathematical subscripts attached to separate code spans. The nested conditional is shown as a valid three-clause Python form, with placeholder names explained. Logical forms and their equivalents occupy single code spans with normal spacing. The mathematical definitions of absolute value retain their mathematical rendering.

## Reading instructions

Section 1.1.1 now describes entering a query, pressing Return and reading its value directly. The former explanation requiring print, the instructions for clicking dark code blocks and the explicit-print description of the REPL have been replaced. The duplicate 486 demonstration is combined into one; its former anchor remains available. The input/output note describes the actual query and output areas.

## Direct expression evaluation

Terminal single-argument print wrappers are replaced by their expression in the query field. For example, the arithmetic query is evaluated directly and displays 19, without an additional None from print. Prints inside functions, setup code and output sequences remain intact, as do calls that explicitly use formatting arguments. Verification identities include the query as well as the source file.

## Explicit lesson prerequisites

The earlier uniform \`from sicp import *\` / Pyodide bootstrap was removed from examples, starter programs and solutions. A simple naming example now contains only \`size = 2\`. Linked-pair examples include readable \`pair\`, \`head\` or \`tail\` definitions as needed; later chapters include their required list and stream definitions. Exercise statements remain in their local Markdown files. No prerequisite is installed secretly in the interpreter.

The original unittest expected values were retained and rerun; they were not regenerated from the new implementations. Native checks use Python without the SICP package. The regression suite also rejects the former bootstrap in any published example, starter or solution.

## Corrected upstream programs

${adaptation.map(a=>`- **${a.id}**: ${a.changes.join(' ')}`).join('\n')}

Additional solution corrections provide missing prerequisites, retain delayed tails as thunks, and replace deep recursive traversals with iterative traversal where needed. Eight-queens construction proceeds iteratively by column, retaining linked-list positions: Firefox exceeded its WebAssembly call stack with the original nested recursive construction. Weighted-stream merges in exercises 3.71–3.72 use a priority queue to avoid deep lazy-call chains; exercise 3.82 discards consumed Monte Carlo stream prefixes. Their reference outputs remain unchanged. Polynomial reference solutions use exact rational arithmetic for Euclidean division. Newly proposed graphics solutions return transformed segments so their geometry can be tested independently of display.

## Intentional errors

${examples.filter(e=>e.expectedError).map(e=>`- **${e.id}** expects \`${e.expectedError}\`: the book uses this failure to explain eager evaluation, nonconvergence or inconsistent constraints.`).join('\n')}

## Remaining limits and unverified cases

${m.examples.filter(e=>!e.source).map(e=>`- **${e.id}**: ${e.reason||e.error}`).join('\n')}

The five native-thread examples above remain readable source, not misleading sequential substitutes. Exercises 3.47 and 3.48 use explicitly identified cooperative/ordered-lock simulations; they do not validate operating-system thread scheduling. The SVG painter adapter reproduces the planar composition operations with a local heart drawing; it is not the upstream JavaScript Rune renderer. It is checked for successful SVG creation, not pixel identity with Source Academy.

${browserRows.flatMap(r=>r.failed.map(f=>`- **${r.browser}/${r.kind}/${f.id}**: ${String(f.error||'Output or feedback assertion failed').split('\n')[0]}`)).join('\n')||'No current-hash browser failures are recorded.'}

## Reproduction

From \`packages/sicp-py\`: \`pnpm adapt\`, \`pnpm test\`, \`pnpm build\`. Run \`scripts/verify-native.py\` and \`scripts/verify-tests.py\` with \`SICP_PYTHON\` pointing to a standard Python 3 installation (no SICP package required). Browser commands are documented in the package README; results contain source/test hashes and elapsed times. \`pnpm run audit\` regenerates this report, which is published by TP Books home.

Text license: CC BY-SA 4.0. Adapted book programs: GPLv3. Bundled runtime: Apache-2.0. Original notices are preserved with the snapshot.
`;
const presentation=json('reports/presentation.json');
const apparatusChecks=['chrome','firefox','safari'].map(browser=>{
 const file=`reports/${browser}-presentation.json`;
 const r=existsSync(new URL(file,root))?json(file):{results:[]};
 return `| ${browser} ${r.version||''} | ${r.results.filter(x=>x.passed).length}/${r.results.length} | ${r.results.reduce((n,x)=>n+x.milliseconds,0)} ms |`;
});
text=text.replace('## Reproduction',`## Reading apparatus aligned with SICP

- **${presentation.counts.notes} notes**: \`tp-ref\`/\`tp-note\`, explicit original page-local numbers, local \`tp-listof\` and global lists grouped into initially closed section accordions.
- **${presentation.bibliographyDefinitions} bibliography entries**: \`tp-biblio\` definitions, local lists on citing pages, one merged global bibliography with occurrence links. **${presentation.citations.length} citations** in the chapter pages are linked using XML citation labels and the reviewed author-date phrases; program strings and historical dates are not interpreted as citations. Question prompts receive their own definitions where required. The source calls the RSA publication “1977”, whereas its bibliography dates the published article 1978: the original citation wording is retained and linked to that bibliography entry.
- **${presentation.counts.figures} illustrations**: local lists and global previews grouped by section. Uncaptioned diagrams receive an accessible “Illustration — filename” label rather than an invented book figure number. Duplicate/empty figure IDs are disambiguated while retaining the first original anchor. Paragraph anchors are separated from figure fences to preserve their block structure.
- **${presentation.counts.exercises} exercises**: local/global lists with original numbers and links, including the 65 reasoning exercises. Their labels are ordinary bold text with anchors, not headings: they do not enter the section numbering or the table of contents.
- **${presentation.counts.examples} interactive examples**: local lists and a global appendix grouped into closed accordions with query, book link and source link. Python syntax highlighting appears in scrollable, interactive source tooltips.
- **${presentation.counts.feedbacks}/${presentation.counts.feedbacks} programming exercises** have explicit local unittest Feedback files. The generator now rejects a missing feedback instead of silently publishing an ungraded programming question. These tests retain the demonstration-regression scope described above; they are not exhaustive graders.

**Index:** ${presentation.index}

The presentation checks inspect a citing page, the non-heading exercise labels in section 1.1.6, and all five appendices, their counts, closed accordion states, local note numbers and the highlighted source preview. They do not rerun every program; the separate execution tables above remain hash-validated against unchanged Python sources. All 160 native correct-answer/wrong-answer feedback pairs were rerun for this update.

| Browser | Presentation checks | Total time |
| --- | ---: | ---: |
${apparatusChecks.join('\n')}

[Generation details](sicp-py-presentation.json), [Chrome checks](sicp-py-chrome-presentation.json), [Firefox checks](sicp-py-firefox-presentation.json), [Safari checks](sicp-py-safari-presentation.json).

Reproduce with \`node scripts/verify-presentation.mjs\` and \`SICPY_BROWSER=firefox|safari\` (Safari uses the existing WebDriver service).

## Reproduction`);
const indexCatalog=json('reports/index-catalog.json');
const indexHash=createHash('sha256').update(read('reports/index-catalog.json')).digest('hex');
const indexChecks=['chrome','firefox','safari'].map(browser=>{
 const file=`reports/${browser}-index.json`;
 const r=existsSync(new URL(file,root))?json(file):{results:[]};
 const current=r.catalogHash===indexHash;
 return `| ${browser} ${r.version||''} | ${current?r.results.filter(x=>x.passed).length:0}/${r.results.length} | ${current?'current':'unverified'} | ${r.results.reduce((n,x)=>n+x.milliseconds,0)} ms |`;
});
const indexExclusions=Object.entries(indexCatalog.crossReferencesExcluded.reduce((counts,r)=>{counts[r.reason]=(counts[r.reason]||0)+1;return counts;},{}));
text=text.replace('## Reproduction',`## Python index adaptation

The [Index](../sicp-py/#/index.md) uses local \`tp-index\` definitions, silent \`tp-ref href="!…"\` occurrence anchors and \`tp-global-listof selector="tp-index" merge group-by="letter"\`. It contains **${indexCatalog.entries.length} hierarchical entries**, **${indexCatalog.occurrences.length} occurrences** and **${indexCatalog.entries.reduce((n,e)=>n+e.see.length+e.seeAlso.length,0)} resolved see/see-also links**. Letter accordions (A–Z plus Symbols) are closed initially.

The preserved XML is traversed in Python-edition order: Scheme-only branches and non-web material are excluded. Paragraph counters are checked against all upstream JSON paragraphs. Each marker is placed at its source paragraph, exercise or note; markers outside a paragraph retain their section/preceding-paragraph location. External question occurrences lead to the exercise in the book. Print index ranges retain their start/end occurrences rather than page-number ranges. Historical references to Scheme remain only where the Python text actually discusses Scheme.

Python terminology replaces declaration-assignment and JavaScript aliases. Functions such as pair, head and tail are labelled **book helpers**, math_log and random_random as **standard-library aliases**, and actual built-ins such as print and str retain their native classification. The stale math_random entry points to random_random. Global and nonlocal keyword entries are added at the paragraphs that explain their scope. All programs, queries, solutions and feedback files remain unchanged.

### Restored cross-references

${indexCatalog.restoredCrossReferences.length} formerly excluded links now lead to published Python explanations. Six refer to existing passages. Four more are supported by short TP-authored additions, without adding a chapter:

- §1.1.2: semicolons separate simple statements on one line; they are not required line terminators.
- §1.2.1: break exits the innermost loop; continue skips the remaining iteration and then resumes the loop's own progression. The note warns against bypassing a necessary while-loop state update.
- §2.2.1: Python lists offer array-like indexing but are distinct from the book's linked-list abstraction. The note also distinguishes the standard-library array.array type.

These explanatory additions live in the reading-text generator; the upstream source snapshot is unchanged. Their anchors are explicit and do not change section or paragraph numbering. The symbolic-expression entry does not claim to describe a Python parser or its AST.

| Original entry → target | Published entry → target | Existing passages |
| --- | --- | --- |
${indexCatalog.restoredCrossReferences.map(r=>`| ${r.from.join(' › ')} → ${r.oldTarget} | ${(r.newFrom||r.from).join(' › ')} → ${r.target} | ${r.passages.map(([page,paragraph])=>page+'#'+paragraph).join(', ')} |`).join('\n')}

**Coverage and limits:** ${indexCatalog.unmapped.length} source occurrences lack an anchor; all published cross-references resolve. This is an adapted source index, not an automatically exhaustive index of every word or Python API. ${indexCatalog.crossReferencesExcluded.length} source cross-references are deliberately excluded:

${indexExclusions.map(([reason,count])=>`- ${count}: ${reason}.`).join('\n')}

The remaining ${indexCatalog.crossReferencesExcluded.length} excluded source cross-references are listed individually below:

| Source entry | Unpublished target | Reason |
| --- | --- | --- |
${indexCatalog.crossReferencesExcluded.map(r=>`| ${r.from.join(' › ')} | ${r.label||'—'} | ${r.reason} |`).join('\n')}

The catalog records the excluded source branches, root-label adaptations and excluded cross-references. No dead links or placeholder destinations are published. These exclusions are editorial limits, not successful tests of chapters 4–5.

Browser checks inspect every page containing occurrences, verify all occurrence IDs and local definitions, compare every global occurrence URL with the catalog, check the hierarchy's cross-reference targets, follow a cross-letter link, and follow paragraph/exercise/note links back to visible content before returning to the index. For each restored cross-reference, the browser also clicks the cross-reference, follows every new occurrence link, verifies that its paragraph is visible, and returns to the index. They also reject leaked index markup in code blocks. Python execution itself is covered by the unchanged-source results above, not rerun by this index check.

| Browser | Passed page/index checks | Catalog | Time |
| --- | ---: | --- | ---: |
${indexChecks.join('\n')}

[Complete index catalog and exclusions](sicp-py-index-catalog.json), [Chrome](sicp-py-chrome-index.json), [Firefox](sicp-py-firefox-index.json), [Safari](sicp-py-safari-index.json).

Reproduce with \`pnpm adapt\`, \`pnpm test\`, \`pnpm build\`, then \`SICPY_BROWSER=chrome|firefox|safari pnpm verify:index\`.

## Reproduction`);
const tracerCandidates=json('scripts/tracer-candidates.json');
const tracerReports=['chrome','firefox','safari'].map(browser=>{
 const file=`reports/${browser}-tracer.json`;
 const report=existsSync(new URL(file,root))?json(file):{results:[]};
 const current=report.results.filter(r=>{const e=examples.find(e=>e.id===r.id);return r.verificationVersion===2&&e&&tracerCandidates.ids.includes(e.id)&&r.sourceHash===digest(e.source)&&r.query===e.query;});
 return {browser,version:report.version||'not checked',current};
});
text+=`
## Python execution traces

Tracing is offered for a curated selection of ${tracerCandidates.ids.length} examples: nested calls, factorial and Fibonacci processes, exponentiation, GCD, linked lists and trees, reduce, symbolic differentiation, queues, closures, memoization, account state, shared mutable pairs, anonymous functions and numerical differentiation. Long computations and other examples outside this selection are not claimed to have been trace-verified. The original source and query remain unchanged. Example 1.1.1-15 additionally records constant-expression evaluation: 8, 8, 16, 48, 3, 9 and 57, with matching source highlights and intermediate values. Its saved JSON retains these values; old recordings cannot recover unrecorded calculations. Additional expression snapshots count toward the 1,000-event recording limit.

This extension adds the 11 previously probed examples (1.2.1-1/2, 1.2.2-1/2, 1.2.4-3, 1.2.5-1, 2.2.2-4, 2.2.3-7, 2.3.2-17, 3.3.2-5 and 3.5.1-15), plus two anonymous-function cases (1.3.2-8 and 1.3.4-2) and numerical differentiation (1.3.4-7). The first five examples of section 1.1.7 are also enabled: sqrt_iter(3, 25), improve(3, 25), average(3, 6), is_good_enough(1.41, 2), and sqrt(5). Their button opening, recorded result, navigation and JSON replay were checked in Chrome, Firefox and Safari. The final example, 1.1.7-9 (square(sqrt(1000))), is enabled as well: all nine examples in section 1.1.7 now offer tracing. Its recorded value, 1000.000369924366, matches the book and the independent CPython execution exactly in all three browsers, including after JSON replay. The 1,000-event limit is unchanged: the earlier probes of count_change(100), constraint propagation and the 51st prime stream element remain outside the enabled selection.

The generator enables \`tracer\` only when the Chrome verification passed for the current source hash and query. The checks open a real \`tp-python\` interpreter in simple mode, open its 75% drawer, record through \`tp-python-tracer\`, exercise first/next/last navigation, reload the saved JSON without changing any snapshot, reject exception/limit events and compare recorded return values (or final globals), including referenced lists, with the book. An expression need not write to standard output: function return values are visible in the recorded call frame, and instrumented operations display their intermediate value below Source. For example 1.1.1-15, the browser checks verify all seven values and their source highlights, then revisit the saved expression in light and dark themes. Finite floating-point values now retain full precision. Numeric results are checked for exact equality with the independently executed CPython result. Anonymous-function results are read from the highlighted active frame, not matched by its display name. When the book gives no explicit expected value, the current source-hashed CPython result supplies the comparison. Recorder regression tests also cover tiny values, integral floats, negative zero, infinities and NaN (run \`pnpm test:python-tracer\` in tp-components). Old saved traces retain their original rounded values; replay cannot reconstruct missing digits. Tests do not cover arbitrary student edits.

| Browser | Version | Passed / candidates | Opened with visible button | Time |
| --- | --- | ---: | ---: | ---: |
${tracerReports.map(r=>`| ${r.browser} | ${r.version} | ${r.current.filter(x=>x.passed).length} / ${tracerCandidates.ids.length} | ${r.current.filter(x=>x.passed&&x.buttonClick).length} | ${(r.current.reduce((s,x)=>s+x.milliseconds,0)/1000).toFixed(1)} s |`).join('\n')}

${tracerReports.map(r=>`[${r.browser} trace results](sicp-py-${r.browser}-tracer.json)`).join(', ')}. Reproduce with \`SICPY_BROWSER=chrome|firefox|safari pnpm verify:tracer\`, then \`pnpm adapt\`.
`;
text+=arithmeticTracerAudit('sicp-py',root)+arithmeticTracerAudit('sicp-py',root,true);
writeFileSync(new URL('reports/audit.md',root),text);
writeFileSync(new URL('reports/summary.json',root),JSON.stringify({generatedAt:new Date().toISOString(),pages:m.pages.length,exercises:m.exercises.length,programming:exercises.length,examples:examples.length,native:nativeRows,browsers:browserRows.map(({rows,...r})=>r)},null,2)+'\n');
console.log(`SICPy audit: ${examples.length} examples, ${exercises.length} feedback files; ${browserRows.reduce((s,r)=>s+r.failed.length,0)} current browser failures.`);

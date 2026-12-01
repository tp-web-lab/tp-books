import {extendedTracerAudit} from './extended-tracer-audit.mjs';
import {additionalTracerAudit} from './additional-tracer-audit.mjs';
import {arithmeticTracerAudit} from "../../sicp-py/scripts/arithmetic-tracer-audit.mjs";
import {exerciseTestsAudit} from './exercise-tests/audit.mjs';
import {tracerAudit} from './tracer-audit.mjs';
import { historyCyclesSummary } from "./history-cycles-audit.mjs";
import { readingHistorySummary } from "./reading-history-audit.mjs";
import { mkdirSync } from "node:fs";
mkdirSync(new URL("../reports/", import.meta.url), { recursive: true });
import {decorateBookPages} from './page-navigation.mjs';
import {executableSolutions} from './exercises/solutions/index.mjs';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
const root=new URL('../',import.meta.url);
const read=name=>JSON.parse(readFileSync(new URL(name,root)));
const examples=read('examples.json'),results=read('verification.json');
for(const r of results){const e=examples.find(e=>e.id===r.id);if(r.signature!==createHash('sha256').update(e.program+'\n'+e.query).digest('hex')){r.status='unverified';r.error='Program changed since verification';}}
const escape=s=>String(s).replaceAll('|','\\|').replaceAll('\n','<br>');
const counts=Object.fromEntries(['passed','equivalent','exercise-result','expected-error','different','error','unverified'].map(status=>[status,results.filter(r=>r.status===status).length]));
const browser=existsSync(new URL('browser-verification.json',root))?read('browser-verification.json'):[];
const browserCurrent=browser.filter(r=>{const e=examples.find(e=>e.id===r.id);return e&&r.signature===createHash('sha256').update(e.program+'\n'+e.query).digest('hex');});
const browserCounts=Object.fromEntries(['passed','equivalent','exercise-result','expected-error','different','error'].map(status=>[status,browserCurrent.filter(r=>r.status===status).length]));
const browserRun=existsSync(new URL('browser-verification-run.json',root))?read('browser-verification-run.json'):null;
const timedBrowser=browserCurrent.filter(r=>Number.isFinite(r.executionMilliseconds));
const fullBrowserRun=browserRun && browserRun.completed===examples.length && browserCurrent.length===examples.length && browserCurrent.every(r=>r.runId===browserRun.startedAt);
const runTimes=timedBrowser.map(r=>r.executionMilliseconds).sort((a,b)=>a-b);
const seconds=n=>(n/1000).toFixed(3);
const median=runTimes.length ? (runTimes[Math.floor((runTimes.length-1)/2)]+runTimes[Math.floor(runTimes.length/2)])/2 : 0;
const slowest=[...timedBrowser].sort((a,b)=>b.executionMilliseconds-a.executionMilliseconds).slice(0,5);
const browserTimingDoc=timedBrowser.length ? `
### Browser execution times

${fullBrowserRun ? `Fresh complete run: **${browserRun.completed}/${browserRun.requested} examples**, from ${browserRun.startedAt} to ${browserRun.finishedAt}, using ${browserRun.browser} ${browserRun.version}. Total elapsed time: **${seconds(browserRun.milliseconds)} s** (includes page navigation, component initialization, source loading and checks).` : 'The available timing records do not all belong to one complete current-source run.'}

Run time measures the awaited tp-scheme Run action, including program reloading when necessary. Cell-check time additionally includes readiness checks and transcript collection, but excludes page navigation. These are observed wall-clock durations on this machine, not speed guarantees. Examples execute sequentially through their real components; no worker-only results are substituted. Firefox and Safari were not checked in this run.

| Timed examples | Total Run time | Median Run time | Longest Run time |
| ---: | ---: | ---: | ---: |
| ${runTimes.length} | ${seconds(runTimes.reduce((sum,n)=>sum+n,0))} s | ${seconds(median)} s | ${seconds(runTimes.at(-1))} s |

Slowest examples: ${slowest.map(r=>`[${r.id}](${examples.find(e=>e.id===r.id).page}#${r.id}) (${seconds(r.executionMilliseconds)} s)`).join(', ')}.

[Download actual results, book results, comparison criteria and timings](docs/scheme-browser-results.json).

| Example | Comparison result | Run (s) | Cell check (s) | Comparison detail |
| --- | --- | ---: | ---: | --- |
${browserCurrent.map(r=>{const e=examples.find(e=>e.id===r.id);return `| [${r.id}](${e.page}#${r.id}) | ${r.status} | ${Number.isFinite(r.executionMilliseconds)?seconds(r.executionMilliseconds):'not measured'} | ${seconds(r.milliseconds)} | ${escape(r.error??r.reason??(r.status==='passed'?'Matches the book after whitespace normalization':r.status==='exercise-result'?'Matches the independently specified exercise answer; the book prints a placeholder':'See recorded comparison'))} |`;}).join('\n')}
` : '';
const bibliography=read('bibliography.json');
const bibliographyCheck=existsSync(new URL('bibliography-verification.json',root))?read('bibliography-verification.json'):null;
const pageListsCheck=existsSync(new URL('page-lists-verification.json',root))?read('page-lists-verification.json'):null;
const notesCheck=existsSync(new URL('notes-verification.json',root))?read('notes-verification.json'):null;
const figuresCheck=existsSync(new URL('figures-verification.json',root))?read('figures-verification.json'):null;
const exercisesCheck=existsSync(new URL('exercises-verification.json',root))?read('exercises-verification.json'):null;
const exerciseMathCheck=existsSync(new URL('exercise-math-verification.json',root))?read('exercise-math-verification.json'):null;
const builtIncludesCheck=existsSync(new URL('book-solution-includes-verification.json',root))?read('book-solution-includes-verification.json'):null;
const interactiveCheck=existsSync(new URL('exercise-browser-verification.json',root))?read('exercise-browser-verification.json'):null;
const bookIndex=existsSync(new URL('index-catalog.json',root))?read('index-catalog.json'):null;
const indexCheck=existsSync(new URL('index-verification.json',root))?read('index-verification.json'):null;
const indexSource=existsSync(new URL('index-source-verification.json',root))?read('index-source-verification.json'):null;
const engineSolutions=existsSync(new URL('solution-verification.json',root))?read('solution-verification.json'):[];
const browserSolutions=existsSync(new URL('solution-browser-verification.json',root))?read('solution-browser-verification.json').results:[];
const digest=value=>createHash('sha256').update(value).digest('hex');
const solutionRows=Object.values(executableSolutions).map(item=>{
 const ref=item.reference?readFileSync(new URL('public/docs/exercises/reference-'+item.reference+'.scm',root),'utf8'):'';
 const program=item.code+'\n(define (run-exercise)\n'+item.query+'\n)';
 const engine=engineSolutions.find(r=>r.number===item.number&&r.signature===digest((item.reference?ref+'\n':'')+item.code+'\n'+item.query));
 const source=readFileSync(new URL('public/docs/exercises/exercise-'+item.number.replace('.','-')+'.solution.scm',root),'utf8');
 const browser=browserSolutions.find(r=>r.number===item.number&&r.signature===digest(ref+'\n'+program)&&(!r.sourceSignature||r.sourceSignature===digest(ref+'\n'+source)));
 return {number:item.number,engine:engine?(engine.passed?'passed':'failed'):'not verified',browser:browser?(browser.passed?'passed':'failed'):'not verified',error:engine?.error??browser?.error??''};
});
const solutionCount=(kind,status)=>solutionRows.filter(r=>r[kind]===status).length;
const exerciseRecords=read('exercises.json');
const solutionRun=existsSync(new URL('solution-browser-verification-run.json',root))?read('solution-browser-verification-run.json'):null;
const timedSolutions=browserSolutions.filter(r=>Number.isFinite(r.executionMilliseconds)&&solutionRows.find(row=>row.number===r.number)?.browser!=='not verified');
const completeSolutionRun=solutionRun&&solutionRun.completed===Object.keys(executableSolutions).length&&solutionRows.every(r=>r.browser!=='not verified')&&browserSolutions.length===solutionRun.completed&&browserSolutions.every(r=>r.runId===solutionRun.startedAt);
const solutionTimes=timedSolutions.map(r=>r.executionMilliseconds).sort((a,b)=>a-b);
const solutionMedian=solutionTimes.length?(solutionTimes[Math.floor((solutionTimes.length-1)/2)]+solutionTimes[Math.floor(solutionTimes.length/2)])/2:0;
const solutionSlowest=[...timedSolutions].sort((a,b)=>b.executionMilliseconds-a.executionMilliseconds).slice(0,5);
const solutionTimingDoc=timedSolutions.length?`
### Solution execution times

${completeSolutionRun?`Fresh complete run: **${solutionRun.completed}/${solutionRun.requested} solutions**, from ${solutionRun.startedAt} to ${solutionRun.finishedAt}, in ${solutionRun.browser} ${solutionRun.version}. Passed: **${solutionRun.passed}**; failed: **${solutionRun.failed}**. Total elapsed time: **${seconds(solutionRun.milliseconds)} s**.`:'Available records do not yet describe one complete current-source run.'}

This campaign executes the distributed .solution.scm files in isolated pages using the book’s compiled components: tp-scheme in simple mode or tp-scheme-playground with its reference.scm file. It verifies the loaded source and light DOM, waits for the complete playground execution queue (not merely the first printed output), and compares the final displayed output exactly with the announced demonstration result. It does not paste the solutions into every question wrapper; Solution-file inclusion is verified separately below. Existing worker-engine records are retained, not presented as a fresh engine-wide campaign.

Run time starts at the real component’s Run action. For a playground it includes preview creation, engine initialization and project loading through completion; for an interpreter it includes program loading when Run needs it. Cell-check time also includes component creation and source loading before Run. These observed durations are not benchmarks comparing the two component types. The compiled-metacircular exercise 5.50 retains its documented 15-minute verification budget; other solutions have a three-minute budget.

| Timed solutions | Sum of Run times | Median Run time | Longest Run time |
| ---: | ---: | ---: | ---: |
| ${solutionTimes.length} | ${seconds(solutionTimes.reduce((sum,n)=>sum+n,0))} s | ${seconds(solutionMedian)} s | ${seconds(solutionTimes.at(-1))} s |

Slowest solutions: ${solutionSlowest.map(r=>`${r.number} (${seconds(r.executionMilliseconds)} s)`).join(', ')}.

[Download expected and actual outputs, source digests and timings](docs/solution-browser-results.json).

| Exercise | Component | Result | Run (s) | Cell check (s) | Detail |
| --- | --- | --- | ---: | ---: | --- |
${browserSolutions.map(r=>{const entry=exerciseRecords.find(e=>e.number===r.number);return `| [${r.number}](${entry?.page??'audit.md'}#sicp-exercise-${r.number.replace('.','-')}) | ${r.component} | ${r.passed?'passed':'failed'} | ${Number.isFinite(r.executionMilliseconds)?seconds(r.executionMilliseconds):'not measured'} | ${Number.isFinite(r.milliseconds)?seconds(r.milliseconds):'not measured'} | ${escape(r.error??(r.passed?'Matches the announced result':`Expected: ${r.expected}\nActual: ${r.actual}`))} |`;}).join('\n')}
` : '';
let cSolution=existsSync(new URL('solution-c-verification.json',root))?read('solution-c-verification.json'):null;
if(cSolution?.signature!==digest(executableSolutions['5.52'].code+'\n'+executableSolutions['5.52'].query))cSolution=null;
await import("./browser-compatibility-audit.mjs");
const text=`# Adaptation and execution audit

## Browser compatibility

[Firefox, Safari and Chromium: results and execution times for all examples and solutions](browser-compatibility.md). The report separates completed campaigns, unexpected failures and cases not yet executed.

## TP Books button and reading history

${readingHistorySummary} for the TP Books toolbar link followed by browser Back: Chromium, Firefox and native Safari, direct launch and embedded book, with and without an anchor. The checks compare the complete URL and the 1,400 px reading position. See [measured positions, corrections, scope and reproduction commands](browser-compatibility.md#tp-books-button-and-reading-history). The report also includes Safari’s native wheel-scroll and subsequent-layout checks after Back. These navigation results are separate from the program execution checks.

${historyCyclesSummary} in successive trips between SICP and TP Books, preserving the latest position on both sites. See [repeated Back and Forward results](browser-compatibility.md#repeated-back-and-forward-between-sicp-and-tp-books).

## Scope

The 33 source sections (headings # and ##) are preserved as individual pages. This edition currently identifies ${examples.reduce((n,e)=>n+e.pairs,0)} adjacent input/result pairs and groups them into ${examples.length} interpreters. This count is **not** a claim that every code block in the book is executable or that automatic detection finds all examples. Ordinary definitions, derivation steps, syntax templates and unfinished exercise programs remain distinct from executable examples.

## Page navigation

Every book page has a tp-toc immediately below its title, with position="end" and expand-all. Reading pages end with local tp-listof lists for figures, interactive examples and exercises, only when corresponding objects are present. Lists retain the original figure/exercise numbers and the interactive edition’s example numbers, and link to their locations on the same page. Figures and examples inside external exercise prompts are included after those prompts load.

${pageListsCheck?`Browser verification: ${pageListsCheck.length} reading pages, ${pageListsCheck.reduce((n,p)=>n+p.figures,0)} figures, ${pageListsCheck.reduce((n,p)=>n+p.examples,0)} examples and ${pageListsCheck.reduce((n,p)=>n+p.exercises,0)} exercises; list counts, nonempty labels and destination anchors checked on every page.`:"Local-list browser verification pending."}

## Section numbering

The 130 numbered headings use sectionNumbering instead of numbers in their title text. Each numbered page declares start as an array (for example [2, 3]); deeper counters resume within that page. Original heading IDs are kept explicitly, and originally unnumbered headings and local-list headings remain unnumbered. section-headings.json records the original rendered numbers, text and IDs for verification. Original-text audits reconstruct the printed titles only for their comparisons. Browser verification in scripts/verify-section-numbering.mjs checks all 130 rendered titles and their TOC destinations across the 27 numbered pages; results are recorded in section-numbering-verification.json.

## Caption numbering

Figure captions are numbered by tp-markdown, rather than containing printed labels. Each generated document declares figureNumbering with its original chapter prefix and initial counter. A data-number override preserves a discontinuity when an exercise is loaded separately; figures containing programs remain in the figure sequence. Original IDs and textual references are unchanged. Text-only conformity checks reconstruct the original labels for comparison; browser verification checks the generated captions. The separate [Automatic numbering](numbering-demo.md) demonstration illustrates independent figure, table and code counters without changing the original book text.

## Notes

All 338 original note references use tp-ref and tp-note. Explicit note numbers retain the printed chapter-local numbering across the split pages. Each page containing notes provides a local tp-listof; [Notes](notes.md) collects them in tp-global-listof, grouped by section in initially closed accordions with links to their original pages. Note text remains unchanged; bibliography references inside notes are retained. Global bibliography citation links point to the visible local copy of a note rather than its hidden definition.

${notesCheck ? `Browser verification: ${notesCheck.pages.length} pages, ${notesCheck.pages.reduce((sum,page)=>sum+page.count,0)} notes, matching local and global numbers, a working tooltip on each page, initially closed section accordions, original-page links and browser Back. The bibliography verification separately checks all 123 citations, including those inside notes.` : "Browser verification pending."}

## List of figures

The [List of figures](figures.md) gathers all 95 original figure captions with their associated images, code or tables. Semantic figure and figcaption elements preserve the original content and numbering. The global list groups figures by section in initially closed accordions, shows image thumbnails and links back to stable figure anchors. Continued figures remain separate entries with distinct anchors.

${figuresCheck ? `Browser verification: ${figuresCheck.groups} section groups, ${figuresCheck.captions.length} captions, ${figuresCheck.images} loaded images, closed initial accordions, original-figure navigation and browser Back.` : "Browser verification pending."}

## List of exercises

The [List of exercises](exercises.md) lists all 357 original exercises by section in initially closed accordions. Each entry displays the original number and links to a stable anchor on the exercise label. Exercise instructions and programs remain unchanged; the list does not imply that every exercise has an interactive solution.

${exercisesCheck ? `Browser verification: ${exercisesCheck.groups} section groups, ${exercisesCheck.links} numbered links, all destination anchors checked, original-exercise navigation and browser Back.` : "Browser verification pending."}

## Interactive programming exercises

257 exercises are stored as individual Markdown definitions in exercises/: 160 interpreter questions and 97 playground questions. Each supplies Title, the original Prompt and a **TP proposed solution**, explicitly distinguished from the authors’ text. The 100 remaining reading, prediction, proof or non-Scheme exercises remain in the reading pages.

${interactiveCheck ? `Browser check: ${interactiveCheck.definitions} external definitions loaded successfully. Exercise ${interactiveCheck.execution.exercise} was edited and executed in tp-scheme; its query returned ${interactiveCheck.execution.expected}.${interactiveCheck.playgroundExecution?` Exercise ${interactiveCheck.playgroundExecution.exercise} was edited and executed in its playground question; it returned ${interactiveCheck.playgroundExecution.expected}.`:""}` : "External-definition browser checks pending."}

Playground projects separate reference.scm (the book evaluator, query engine or register-machine implementation) from exercise.scm (the learner’s work). Interpreter questions provide an editable starter and a separate query. Starters deliberately raise an explanatory error until completed. All 257 Solution fields include their exercise-X-Y.solution.scm file with mode=raw in a Scheme code fence rather than duplicating the program. Exercise 5.50 adds a TP execution-time notice to its prompt: compilation and execution can take several minutes. The notice is excluded from comparisons with the original book text. All 257 solutions supply a copyable Scheme program, a run-exercise query and an expected result, headed simply **TP proposed solution**.

| Verification | Passed | Failed | Not verified for the current source |
| --- | ---: | ---: | ---: |
| LIPS engine | ${solutionCount('engine','passed')} | ${solutionCount('engine','failed')} | ${solutionCount('engine','not verified')} |
| Chromium: tp-scheme / tp-scheme-playground | ${solutionCount('browser','passed')} | ${solutionCount('browser','failed')} | ${solutionCount('browser','not verified')} |

The browser check executes each program in its actual component: 160 interpreters and 97 playgrounds, including loading reference.scm through load-project. It compares the displayed result with the announced result. Source digests invalidate earlier results whenever code or queries change. Detailed records: solution-verification.json and solution-browser-verification.json. A passing demonstration is not an exhaustive proof for all possible inputs.

${solutionTimingDoc}

${solutionRows.some(r=>r.engine!=='passed'||r.browser!=='passed')?'| Exercise | Engine | Browser | Detail |\n| --- | --- | --- | --- |\n'+solutionRows.filter(r=>r.engine!=='passed'||r.browser!=='passed').map(r=>'| '+r.number+' | '+r.engine+' | '+r.browser+' | '+escape(r.error)+' |').join('\n'):'All current demonstration queries pass in both verification layers.'}

${exerciseMathCheck?`Math rendering: ${exerciseMathCheck.results.length} external exercise definitions checked in the built book, with ${exerciseMathCheck.results.reduce((n,r)=>n+r.formulas,0)} formulas rendered as MathJax SVG and no missing formulas or MathJax error nodes. External Prompt and Solution fields are typeset before the question copies them; this includes the fraction in Exercise 1.2. See exercise-math-verification.json and scripts/verify-exercise-math.mjs.`:""}

${builtIncludesCheck?`Built-book verification: ${builtIncludesCheck.results.length} Solution blocks match their included Scheme files, including line breaks. This check uses the distributed components copied into the built book, not the component development server.`:""}

### Advanced implementation choices and limits

- Picture-language checks compare geometric segments; they do not validate a graphical canvas rendering. Concurrency exercises check state transitions and lock ordering, not actual parallel browser threads.
- Pair-identity checks in exercises 3.17 and 3.18 use LIPS interoperability with WeakSet to handle cyclic pairs without passing them through its structural inspection. Monte Carlo demonstrations use a repeatable seed and a numerical tolerance.
- Nondeterministic and relational searches retain their search-order limitations. Tests use finite searches. Delayed filters require their variables to become bound; they are not constructive negation. The scoped-query solution illustrates local variable cells and temporary hypotheses.
- The compiled metacircular evaluator uses numeric frame identifiers to avoid exposing cyclic objects to LIPS. Definitions are compiled and loaded separately; they share the same global environment. Its tests cover recursion and mutation, not every Scheme dialect feature.
- Exercise 5.52 runs a Scheme compiler in the playground. Executing its emitted C is verified separately with a C compiler. ${cSolution?.passed?'The generated evaluator returned '+cSolution.actual+' and passed an interactive read/evaluate/print session.':'Native C execution has not yet been verified.'} Its C runtime uses double-precision numbers, process-lifetime allocation without garbage collection, and the native C stack without proper tail-call optimization. See solution-c-verification.json.
- Open-coded arithmetic assumes the compiler’s usual fixed global primitive bindings. The examples check lexical shadowing; arbitrary redefinitions of those global primitives are outside that optimization’s contract.

The original prompts are compared by digest after restoring the original image URL spelling. Relative image URLs are adjusted for the external definition; the Context field preserves the original page base for nested components. Global lists read only the Prompt, never the program or solution.

## External Scheme sources

The 119 interactive examples load their programs through the interpreter src attribute from individual .scm files in examples/. These files are generated from the same verified programs, including support definitions. Queries and expected printed results remain in the reading pages. Source extraction does not change execution or the original book text. The [List of examples](examples.md) groups all 119 interpreters by reading section in initially closed accordions, with a link to each interpreter and its Scheme source file.

## Book index

The [Index](index.md) uses tp-index definitions, silent tp-ref occurrences and tp-global-listof. It preserves the XML index's original terms, parent/child hierarchy and all see/see-also wording. The merged index is grouped by letter in initially closed tp-accordion panels, with a Symbols group. Cross-references display their original labels as links and open the destination letter. Structured see/see-also attributes use native Markdown quoting, keeping JSON quotation marks intact instead of displaying HTML entities. Source links are grouped by reading section and point to the authors' indexed locations, including footnotes and code listings; they are not a search for every repetition of a word.

The source inventory contains **${bookIndex?.entries.length ?? 0} entries and subentries**, **${bookIndex?.occurrences.length ?? 0} occurrences** and **${bookIndex?.entries.reduce((n,e)=>n+e.see.length+e.seeAlso.length,0) ?? 0} cross-references**. All selected Scheme/PDF INDEX nodes are collected, including snippet, figure and epigraph metadata. Literal code is not modified: its index markers are placed next to the corresponding listing or interactive interpreter. Range endpoints are retained as two occurrence links, rather than PDF page ranges. Declaration italics and printed page numbers are not reproduced as web location labels.

The independent PDF check searches both columns of index pages 583–618. It finds ${indexSource?.matched ?? 0} of ${indexSource?.labels ?? 0} distinct labels after normalizing whitespace, punctuation and ligatures. This is a label-presence check, not a pixel-level comparison or proof of identical printed typography. The sole reviewed exception, **naming (with define)**, is intermixed with a broken font declaration in the PDF; the readable XML wording is retained. Original JavaScript terminology still present in the supplied Scheme PDF is preserved.

${indexCheck ? `Browser verification: ${indexCheck.terms} entries, ${indexCheck.occurrences} occurrence links, ${indexCheck.crossrefs} resolved cross-references and ${indexCheck.letters.length} letter/symbol panels. All occurrence markers and their local definitions were checked on ${indexCheck.pages.length} reading pages; source navigation, a footnote destination and browser Back were tested.` : 'Browser verification pending.'}

### Explicit cross-reference resolutions

The following targets use an unambiguous qualified name or the corresponding Scheme terminology. The displayed cross-reference wording remains unchanged.

| Source entry | Original cross-reference | Resolved target |
| --- | --- | --- |
${bookIndex?.resolvedAliases.map(e=>`| ${escape(e.from)} | ${escape(e.label)} | ${escape(e.target)} |`).join('\n') ?? ''}

### Unresolved original cross-references

These ${bookIndex?.unresolved.length ?? 0} references name targets that cannot be identified unambiguously in the supplied Scheme index. Their original wording remains visible as plain text; no destination or occurrence is invented.

| Source entry | Relation | Original target |
| --- | --- | --- |
${bookIndex?.unresolved.map(e=>`| ${escape(e.from)} | ${e.kind==='see'?'see':'see also'} | ${escape(e.label)} |`).join('\n') ?? ''}

## Measured results

The worker table retains the existing source-signed verification records; it is separate from the fresh browser campaign reported below. Worker tests use LIPS 1.0.0-beta.23.1, the same version as tp-scheme. Each example runs in an isolated worker. The test records the actual output; the original expected result is never substituted for it.

| Matches (whitespace ignored) | Equivalent values / printing | Exercise answers | Intentional error | Different output | Unexpected error / timeout | Not verified after editing |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| ${counts.passed} | ${counts.equivalent} | ${counts['exercise-result']} | ${counts['expected-error']} | ${counts.different} | ${counts.error} | ${counts.unverified} |

Scheme whitespace and equivalent quote spellings are normalized. Numeric comparisons allow the book’s printed precision plus floating-point roundoff; all other tokens are preserved. A contradiction deliberately raised by the book is an expected error. Where the book prints a placeholder answer, the test checks an independently specified exercise result. These categories are not exact textual matches.

## Execution adaptations

Original prose, exercise instructions and printed results remain unchanged. Editable support code is supplied separately in each interpreter:

- Missing exercise procedures receive explicitly identified TP reference implementations; students may edit or replace them.
- Constructors and mutable state use the versions and preceding operations from the corresponding passage, rather than unrelated later definitions with the same name.
- Infinite streams display only the finite prefix printed in the book. The coin-count recurrence caches repeated subproblems for browser performance.
- Chapters 4 and 5 use the original metacircular, lazy, nondeterministic and query evaluators, register-machine simulator and compiler. Finite drivers replace blocking input loops and replay the state needed by transcript continuations.
- Closure environments and memoized thunks use message-passing storage in the embedded evaluators to avoid LIPS traversing cyclic value representations. Evaluation, lexical scoping and memoization remain explicit in Scheme.
- The 1,000-step lazy integral uses the equivalent explicit delay/force solver from section 3.5.4 to avoid the cost of a second interpretation layer. Its recurrence and result are computed, not substituted.
- Pure Scheme support programs can disable LIPS promise/cycle instrumentation after their cyclic environments have been hidden behind message-passing objects. This is a runtime adaptation, not portable Scheme syntax.
- The compiler's stack statistics come from the instrumented stack during execution; expected numbers are never injected into the output.

Only the 119 detected interactive cells are covered. Other listings and exercises are not claimed to be executable. Remaining failures, timeouts and browser checks are reported separately below.

## Verification in tp-scheme

The browser check opens the actual generated reading pages in Chromium and runs each light-DOM tp-scheme cell. It checks that the editor source and query equal the verified manifest, then compares the transcript after the query prompt. Program-loading output is retained separately in the recorded transcript. The pinned LIPS runtime is loaded by tp-scheme itself, not replaced by a test mock.

Current source verified in the browser: **${browserCurrent.length}/${examples.length} cells**. Results: ${browserCounts.passed} matching, ${browserCounts.equivalent} equivalent, ${browserCounts['exercise-result']} exercise answers, ${browserCounts['expected-error']} expected-error cases, ${browserCounts.different} differences, ${browserCounts.error} unexpected errors. Missing or stale: **${examples.length-browserCurrent.length}**.

${browserCurrent.filter(r=>['different','error'].includes(r.status)).map(r=>`- ${r.id}: ${escape(r.error??r.reason??r.actual)}`).join('\n')}

${browserTimingDoc}

## Bibliography and citations

The reading edition uses tp-ref with the original author-date wording, tp-biblio definitions and one tp-listof on each page containing citations. References uses one merged tp-global-listof, retaining uncited notices and combining identical local definitions. Its links lead back to every citation, grouped by page; local reference scopes remain independent.

There are **${bibliography.citations.length} citation occurrences** and **${bibliography.entries.length} distinct notices**. Citations explicitly tagged in the XML are converted structurally. Additional plain-text author-date citations are linked using a reviewed mapping; historical dates and Scheme source are not heuristically rewritten. The canonical text used for PDF comparison is unchanged.

Eight notices cited in the PDF are absent from its bibliography. The linked edition restores the exact notices below, preserving the citation wording and keeping every original bibliography entry. These are disclosed editorial additions, not changes to the supplied PDF.

| Notice | Provenance |
| --- | --- |
${bibliography.entries.filter(e=>e.supplemental).map(e=>`| ${e.label} | ${e.source?`[Original SICP bibliography](${e.source})`:e.provenance} |`).join('\n')}

Browser checks in scripts/verify-bibliography.mjs verify local labels, tooltip content, local lists, global merging, citation links and browser Back navigation. Results are recorded in bibliography-verification.json.${bibliographyCheck?` Latest successful run: **${bibliographyCheck.pages.length} citing pages, ${bibliographyCheck.global.citations} citation links, one merged list of ${bibliographyCheck.global.terms} notices**, with tooltips and browser Back checked.`:''}

## Text conformity

All 33 reading sections have been compared with the supplied PDF. See the [section-by-section text conformity audit](text-conformity.md) for the method, corrections, authorized exceptions and limits. Execution failures above remain independent of that check.

## Source recovery

The initially supplied Markdown is preserved unchanged for provenance, but is not used as the reading text: its exporter omitted Scheme-specific passages. The reading text is regenerated from the original XML at the revision recorded in source/upstream.json, selecting Scheme and PDF-only content. It includes 357 exercises, 338 notes and 95 figure captions. The 620-page original PDF is included, identified by SHA-256 in source/reference.json, and linked from every section. Its title pages and printed index remain available in that PDF.

Text recovery and interpreter compatibility are separate checks. Original prose and printed results are retained; added dependency programs are editorial additions documented here rather than by technical notices in the reading pages. The detailed text conformity report records comparisons against the PDF itself, not only the XML revision. Formula layout, page breaks and typography can differ in the web presentation. Global names can denote different procedures in different sections; adaptations select the appropriate version for each tested cell.

## Interactive examples

| Example | Context | Result | Detail |
| --- | --- | --- | --- |
${results.map(r=>{const e=examples.find(e=>e.id===r.id);return `| [${r.id}](${r.page}#${r.id}) | ${e.exercise?`Exercise ${e.exercise}`:'Demonstration / transcript'} | ${r.status} | ${escape([r.error, r.status==='different'?`Expected: ${r.expected}\nActual: ${r.actual}`:r.reason, e.adaptation].filter(Boolean).join(' — ') || 'Matches the supplied result')} |`;}).join('\n')}

## Reproduce

Run pnpm adapt, then node packages/sicp/scripts/verify.mjs. With pnpm dev:sicp running, run node packages/sicp/scripts/verify-browser.mjs (BOOK_URL defaults to http://127.0.0.1:4340/), then node packages/sicp/scripts/audit.mjs from the repository root. verification.json contains the complete actual and expected outputs. No browser execution is triggered when a page opens.
`;
writeFileSync(new URL('reports/scheme-browser-results.json',root),JSON.stringify({run:browserRun,completeCurrentRun:!!fullBrowserRun,results:browserCurrent.map(r=>{const e=examples.find(e=>e.id===r.id);return {...r,expected:e.expected,comparisonExpected:e.exerciseResults??e.expected,expectedError:e.expectedError};})},null,2)+'\n');
writeFileSync(new URL('reports/solution-browser-results.json',root),JSON.stringify({run:solutionRun,completeCurrentRun:!!completeSolutionRun,results:browserSolutions},null,2)+'\n');
const executionRegression = existsSync(new URL('execution-regression-verification.json',root)) ? read('execution-regression-verification.json') : null;
const executionNote = executionRegression ? `
## Example 110: execution-time regression

Verified on ${executionRegression.date.slice(0,10)}. The earlier timeout did not reproduce in isolation: the unchanged Scheme program returned all five book results in ${(executionRegression.previousIsolatedMilliseconds/1000).toFixed(2)} seconds. The historical timeout's immediate cause is not established by that successful rerun.

The regression test previously imposed 100 seconds despite this example declaring a 120-second budget. Regression tests and verification now share the per-example timeout policy. The outer test allows an additional five seconds for worker cleanup, workers and timers are cleaned up even after test failure, and the complete suite runs at most two test files concurrently to avoid unbounded competing Scheme workers. The example 110 assertion requires the exact expected output. The Scheme source and query are unchanged.

| Check | Result | Time |
| --- | --- | --- |
| Worker execution | Five exact book results | ${(executionRegression.workerMilliseconds/1000).toFixed(2)} s |
| Real tp-scheme in the compiled book | Five exact book results; source and query match; light DOM | ${(executionRegression.browserMilliseconds/1000).toFixed(2)} s |
| Complete book test suite | ${executionRegression.suite.passed}/${executionRegression.suite.tests} tests passed; ${executionRegression.suite.failed} failures | ${(executionRegression.suite.milliseconds/1000).toFixed(2)} s |

The report is recorded in execution-regression-verification.json, alongside the refreshed worker and browser records for example-110. Timings are observations on this test run, not execution-speed guarantees. That targeted regression run retained the other example records. The Verification in tp-scheme section above separately reports the latest complete browser run and its timings.
` : '';
writeFileSync(new URL('reports/audit.md',root),text+executionNote+tracerAudit()+arithmeticTracerAudit("sicp",root)+arithmeticTracerAudit("sicp",root,true)+additionalTracerAudit()+extendedTracerAudit()+exerciseTestsAudit()+"\n## Automatic exercise numbering\n\nThe 357 exercises use `exerciseNumbering` with a chapter prefix and a page-specific start. Printed numbers have been removed from reading-page labels and question titles; original IDs, source filenames and links are retained. `scripts/exercise-numbering.mjs` applies the migration reproducibly and reconstructs printed labels for text-conformity audits. The compiled-browser report `exercise-numbering-verification.json` verifies the original numbers, loaded question summaries and 357 global-list links. Examples intentionally do not enable `exampleNumbering`.\n");
// Technical verification details belong to the home site, not reading pages.
for (const page of new Set(examples.map(e => e.page))) {
 const path = new URL(`public/docs/${page}`, root);
 writeFileSync(path, readFileSync(path, 'utf8').replace(/<!-- verification:[\s\S]*?<!-- \/verification -->\n\n/g, ''));
}
console.log(counts);

await import("./text-audit.mjs");

decorateBookPages();

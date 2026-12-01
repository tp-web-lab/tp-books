import {writeExerciseTest} from './exercise-tests/generate.mjs';
import {executableSolutions} from './exercises/solutions/index.mjs';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {coding,solutions,workspace} from './exercises/catalog.mjs';
import './exercises/chapter1.mjs';import './exercises/chapter2.mjs';import './exercises/chapter3.mjs';import './exercises/chapter4.mjs';import './exercises/chapter5.mjs';
import {evaluator,queryEvaluator,registerMachine} from './evaluator-programs.mjs';
const root=new URL('../',import.meta.url);
export function renderedSolution(number,kind){
 const item=executableSolutions[number];
 if(!item)return '**TP proposed solution**\n\n'+solutions[number];
 const code=(kind?'(load-project \"/reference.scm\")\n\n':'')+item.code+'\n\n(define (run-exercise)\n  '+item.query+')'+(kind?'\n\n(run-exercise)':'')+'\n';
 const name='exercise-'+number.replace('.','-')+'.solution.scm';
 write(name,code);
 return '**'+item.label+'**\n\n'+solutions[number].replace(/```scheme[\s\S]*?```/g,'').trim()+'\n\n```scheme\n::include{'+name+' mode=raw}\n```\n\nExpected result:\n\n```text\n'+item.expected+'\n```';
}

const indent=s=>s.split('\n').map(line=>'    '+line).join('\n');
const write=(name,text)=>writeFileSync(new URL('public/docs/exercises/'+name,root),text);
const hash=s=>createHash('sha256').update(s).digest('hex');
export function generateExercises(pages,forms){
 mkdirSync(new URL('public/docs/exercises/',root),{recursive:true});
 const runtimes=new Map();const records=[];
 for(const page of pages){const url=new URL('public/docs/'+page.file,root);let text=readFileSync(url,'utf8');
 text=text.replace(/<!--tp-exercise:([\d.]+)-->([\s\S]*?)<!--\/tp-exercise:\1-->/g,(_all,number,body)=>{
  if(!coding.has(number)){records.push({number,page:page.file,kind:'reading',reason:'Prediction, explanation, proof or non-Scheme task; original exercise retained.'});return '\n'+body.trim()+'\n';}
  const heading=/^:strong:`Exercise [\d.]+\.`\{[^\n]*?data-sicp-exercise\}/;
  const prompt=body.trim().replace(heading,'').trim();if(!heading.test(body.trim()))throw Error('Missing exercise heading '+number);
  if(!solutions[number])throw Error('Missing TP solution '+number);
  const key=number.replace('.','-'),id='exercise-'+key,file=id+'.md',kind=workspace(number);
  const codeBlocks=[...prompt.matchAll(/^```scheme\n([\s\S]*?)^```/gm)].map(m=>m[1].trim());
  const starter=`; Exercise ${number}: write your solution here.\n; Complete run-exercise with a test of your procedures, or replace the query.\n${codeBlocks.length?'; Source excerpts from the exercise (comments, not expected-output code):\n'+codeBlocks.map(c=>c.split('\n').map(l=>'; '+l).join('\n')).join('\n;\n')+'\n':''}\n(define (run-exercise)\n  (error "Exercise ${number}: implement the requested program and a test query."))\n`;
  let sourceField='Program\n:\n'+indent('```scheme\n'+starter.trimEnd()+'\n```');
  const tag=kind?'tp-scheme-playground-question':'tp-scheme-interpreter-question';
  let project;
  if(kind){
   if(!runtimes.has(kind))runtimes.set(kind,kind==='machine'?registerMachine(forms):kind==='query'?queryEvaluator():evaluator(kind,forms));
   const reference=runtimes.get(kind);const main=`(load-project "/reference.scm")\n\n${starter}\n(run-exercise)\n`;
   project={name:`SICP Exercise ${number}`,entry:'/exercise.scm',files:[{path:'/reference.scm',language:'scheme',content:reference},{path:'/exercise.scm',language:'scheme',content:main}]};
   write(id+'.json',JSON.stringify(project,null,2)+'\n');write(id+'.scm',main);
   sourceField=`Source\n: [Editable project](${id}.json)`;
  }
  // The prompt is copied exactly from the adapted reading text, including its notes, figures and existing examples.
  const warning=number==='5.50'?'\n\n<!-- tp-exercise-runtime-warning -->\n**Execution time:** Compiling and running the metacircular evaluator can take several minutes. Please wait for execution to finish.\n<!-- /tp-exercise-runtime-warning -->':'';
  const definition=`---\nmath: latexmath\n---\n\nTitle\n: Exercise\n\nPrompt\n:\n${indent(prompt.replaceAll('](docs/', '](')+warning)}\n\nContext\n: [Original page](../${page.file})\n\n${sourceField}\n\nQuery\n: \`(run-exercise)\`\n\nFeedback\n: ${writeExerciseTest(number)}\n\nSolution\n:\n${indent(renderedSolution(number,kind))}\n`;
  write(file,definition);
  records.push({number,page:page.file,kind:kind?'playground':'interpreter',file:'exercises/'+file,test:'exercises/'+id+'.test.scm',component:tag,promptSha256:hash(prompt),solutionSha256:hash(renderedSolution(number,kind)),solutionKind:executableSolutions[number]?'executable Scheme':'TP worked explanation',reference:kind,starterStatus:'intentionally incomplete',runtimeStatus:'not yet verified',project:project?'exercises/'+id+'.json':undefined});
  return `::: ${tag} {id="sicp-exercise-${key}" title="Exercise ${number}" data-sicp-exercise src="exercises/${file}"}\n:::\n\n`;
 });
 if(/<!--\/?tp-exercise:/.test(text))throw Error('Unclosed exercise marker in '+page.file);
 writeFileSync(url,text);
 }
 if(records.length!==357||records.filter(e=>e.kind!=='reading').length!==coding.size)throw Error('Incomplete exercise extraction');
 writeFileSync(new URL('exercises.json',root),JSON.stringify(records,null,2)+'\n');
 for(const [kind,source] of runtimes)write('reference-'+kind+'.scm',source);
 const list=new URL('public/docs/exercises.md',root);writeFileSync(list,readFileSync(list,'utf8').replace('selector="strong[data-sicp-exercise]"','selector="[data-sicp-exercise]"'));
 const cover=new URL('public/docs/cover.md',root);writeFileSync(cover,readFileSync(cover,'utf8')+`\n## Programming exercises\n\n${coding.size} programming exercises let you write and test Scheme code. Read the statement, edit the program and enter a query to try your answer. Submit runs the exercise’s test file on your current code. Larger projects provide several files. Proposed solutions are identified separately; you can copy them into the editor and run their demonstration query.\n`);
 console.log(`${records.filter(e=>e.kind==='interpreter').length} interpreter questions; ${records.filter(e=>e.kind==='playground').length} playground questions; ${records.filter(e=>e.kind==='reading').length} reading exercises.`);
 return records;
}

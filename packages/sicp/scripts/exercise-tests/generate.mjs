import {readFileSync, writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {executableSolutions} from '../exercises/solutions/index.mjs';
import {extraCases} from './cases.mjs';
const root = new URL('../../', import.meta.url);
export function exerciseTestSource(number) {
 const item = executableSolutions[number];
 if (!item) throw Error('Missing solution contract: '+number);
 const suite='SICP Exercise '+number;
 const comments = `; ${suite}\n; Behavioral checks, not a proof of correctness or complexity.\n; Implement the procedures used below; run-exercise is the example's entry point.\n; These tests never load the proposed solution.\n`;
 const baseline = item.reference
  ? `(test-equal "Program scenario" ${JSON.stringify(item.expected)} tp-test-program-output)`
  : `(test-equal "Demonstration result" '${item.expected.replace(/(\d+)\/-(\d+)/g, '-$1/$2')} (run-exercise))`;
 const extra = (extraCases[number]??[]).map(([label,expression,expected])=>`(test-equal ${JSON.stringify(label)} '${expected}\n  ${expression})`);
 return `${comments}\n(test-begin ${JSON.stringify(suite)})\n${baseline}\n${extra.join('\n')}\n(test-end ${JSON.stringify(suite)})\n`;
}
export function writeExerciseTest(number) {
 const name='exercise-'+number.replace('.','-')+'.test.scm';
 writeFileSync(new URL('public/docs/exercises/'+name,root),exerciseTestSource(number));
 return name;
}
export function synchronizeExerciseTests() {
 const records=JSON.parse(readFileSync(new URL('exercises.json',root),'utf8'));
 let count=0;
 for (const record of records.filter(r=>r.file)) {
  const filename=writeExerciseTest(record.number);
  const path=new URL('public/docs/'+record.file,root);
  let definition=readFileSync(path,'utf8');
  definition=definition.replace(/\nFeedback\n:[\s\S]*?(?=\nSolution\n:)/,'');
  definition=definition.replace('\nSolution\n:',`\nFeedback\n: ${filename}\n\nSolution\n:`);
  writeFileSync(path,definition);
  record.test='exercises/'+filename;
  count++;
 }
 writeFileSync(new URL('exercises.json',root),JSON.stringify(records,null,2)+'\n');
 console.log(`Generated ${count} Scheme test files and Feedback fields.`);
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) synchronizeExerciseTests();

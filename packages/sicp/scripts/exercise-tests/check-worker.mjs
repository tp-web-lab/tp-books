import {parentPort,workerData} from 'node:worker_threads';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {dirname,join} from 'node:path';
import lips from 'lips';
import {advancedCases} from './advanced-cases.mjs';
import {executableSolutions} from '../exercises/solutions/index.mjs';
const root=new URL('../../',import.meta.url),number=workerData;
const rows=[];
try {
 const require=createRequire(import.meta.url);await lips.bootstrap(join(dirname(require.resolve('lips')),'std.xcb'));
 const port=new lips.OutputPort(()=>{}),i=new lips.Interpreter('advanced-test-check',{stdout:port,stderr:port});
 const runtimeRoot=new URL('../../../tp-components/src/components/scheme-playground/',root);
 const raw=readFileSync(new URL('scheme-test-runtime.ts',runtimeRoot),'utf8');
 const framework=readFileSync(new URL('vendor/srfi-64.scm',runtimeRoot),'utf8')+raw.split('`${srfi64}')[1].split('`;')[0];
 i.set('tp-test-result',(group,name,status,detail)=>rows.push({name:String(name),status:String(status),detail:String(detail)}));
 await i.exec(framework);
 const env=i.__env__.inherit('submitted');const evaluate=i.get('eval');env.set('eval',(code,scope)=>evaluate(code,scope??env));
 const item=executableSolutions[number];
 if(item.reference)await i.exec(readFileSync(new URL(`public/docs/exercises/reference-${item.reference}.scm`,root),'utf8'),{env});
 let source=readFileSync(new URL(`public/docs/exercises/exercise-${number.replace('.','-')}.solution.scm`,root),'utf8').replace(/^\(load-project[^\n]+\)\s*/,'').replace(/\n\(run-exercise\)\s*$/,'');
 await i.exec(source,{env});
 if(number==='5.50')await i.exec('(run-exercise)',{env});
 for(const [label,expr,expected] of advancedCases[number])await i.exec(`(test-begin "${number}") (test-equal ${JSON.stringify(label)} '${expected} ${expr}) (test-end "${number}")`,{env});
 parentPort.postMessage({number,passed:rows.every(r=>r.status==='pass'),rows});
}catch(e){parentPort.postMessage({number,passed:false,error:String(e.message??e),rows});}

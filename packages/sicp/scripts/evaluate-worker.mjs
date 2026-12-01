import {parentPort,workerData} from 'node:worker_threads';
import lips from 'lips';
import {createRequire} from 'node:module';
import {dirname,join} from 'node:path';
const require=createRequire(import.meta.url);
let output='';
try {
 await lips.bootstrap(join(dirname(require.resolve('lips')),'std.xcb'));
 const port=new lips.OutputPort(value=>{output+=String(value);if(output.length>20000)throw Error('Output limit reached');});
 const interpreter=new lips.Interpreter('sicp',{stdout:port,stderr:port});
 await interpreter.exec(workerData.program);
 if(workerData.traceCompiler){
  interpreter.set('tp-solution-progress',value=>parentPort.postMessage({progress:String(value)}));
  await interpreter.exec("(define measured-compiled-value compiled-value) (define (compiled-value expression) (tp-solution-progress (format \"~s\" (if (and (pair? expression) (eq? (car expression) 'define)) (cadr expression) (car expression)))) (measured-compiled-value expression))");
 }
 output='';
 const values=await interpreter.exec(workerData.query);
 const last=values.at(-1);
 const result=String(interpreter.get('repr')(last,true));
 if(!['undefined','#void'].includes(result)) output+=result;
 parentPort.postMessage({actual:output.trim()});
} catch(e){parentPort.postMessage({error:String(e.message??e),actual:output.trim()});}

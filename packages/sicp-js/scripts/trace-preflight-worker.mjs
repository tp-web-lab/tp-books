import {parentPort} from 'node:worker_threads';
import {recordJavaScript} from '../../../../tp-components/src/components/javascript-tracer/recorder.js';
import {checkTrace} from './trace-check.mjs';
parentPort.on('message',({item,source})=>{try{parentPort.postMessage({passed:true,...checkTrace(recordJavaScript(source.trimEnd()+'\n\n'+item.query),item,source)});}catch(e){parentPort.postMessage({passed:false,error:String(e.message||e)});}});

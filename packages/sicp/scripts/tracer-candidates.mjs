import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
export const tracerSignature = item => createHash('sha256').update(item.program.trimEnd()+'\n\n'+item.query).digest('hex');
const report=JSON.parse(readFileSync(new URL('../reports/tracer-results.json',import.meta.url),'utf8'));
export function supportsTracer(item) {
 const result=report.results.find(result=>result.id===item.id);
 return result?.enabled === true && result.signature === tracerSignature(item);
}

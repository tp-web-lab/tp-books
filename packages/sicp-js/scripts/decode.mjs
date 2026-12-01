import fs from 'node:fs';
import path from 'node:path';
import LZ from 'lz-string';
const root=new URL('../',import.meta.url);const dir=new URL('source/generated/json_js/',root);
const pages=fs.readdirSync(dir).filter(n=>/^[12345](?:\.\d+)*\.json$/.test(n)).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true})).map(file=>({id:file.slice(0,-5),nodes:JSON.parse(fs.readFileSync(new URL(file,dir),'utf8'))}));
function walk(n){if(Array.isArray(n)){n.forEach(walk);let last;for(const x of n){if(x?.tag==='SNIPPET'){if(x.code)last=x;else if(last&&x.output!==undefined&&!last.output){last.expected=x.output;last=undefined;}}}}else if(n&&typeof n==='object'){if(n.program){const encoded=new URLSearchParams(n.program).get('prgrm');n.code=LZ.decompressFromEncodedURIComponent(encoded);}if(n.output!==undefined)n.expected=n.output;for(const k of ['child','solution','captionBody'])walk(n[k]);}}
pages.forEach(p=>walk(p.nodes));fs.writeFileSync(new URL('reports/content.json',root),JSON.stringify(pages,null,2)+'\n');console.log(`${pages.length} source pages decoded`);

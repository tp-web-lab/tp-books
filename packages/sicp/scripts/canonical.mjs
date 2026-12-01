import {enableIndexMarkup,indexSourceFile,indexRecords,indexWasRecorded} from './index-source.mjs';
import {createHash} from 'node:crypto';
import {linkUnmarkedCitations,restoredBibliography} from './bibliography-links.mjs';
import {readFileSync,writeFileSync,readdirSync,mkdirSync} from 'node:fs';
import {join,basename} from 'node:path';
import {fileURLToPath} from 'node:url';
import {DOMParser} from '@xmldom/xmldom';
import {exerciseRecords,renderExerciseSolution,recursiveProcessTextMarkdown,resetMarkdownCounters,finalizeMarkdown,labelMap,takeFootnotes,extractCode,enableBibliographyLinks,bibliographyEntries,bibliographyCitations} from './upstream/parseXmlMarkdown.js';
const root=fileURLToPath(new URL('../',import.meta.url)),xml=join(root,'source/upstream/xml');
function walk(dir){const entries=readdirSync(dir,{withFileTypes:true});const parent=`${basename(dir)}.xml`;return entries.sort((a,b)=>a.name===parent?-1:b.name===parent?1:a.name.localeCompare(b.name,'en',{numeric:true})).flatMap(e=>e.isDirectory()?walk(join(dir,e.name)):e.name.endsWith('.xml')?[join(dir,e.name)]:[]);}
const files=['02foreword84.xml','03prefaces96.xml','04acknowledgements04.xml'].map(p=>join(xml,'others',p));
for(let i=1;i<=5;i++)files.push(...walk(join(xml,`chapter${i}`)));
files.push(join(xml,'others/97references97.xml'));
const docs=files.map(file=>{
 const data=readFileSync(file,'utf8').replace(/&(?!amp;|lt;|gt;|quot;|apos;|#)[\w.]+;/g,'');
 return {file,doc:new DOMParser().parseFromString(data,'text/xml')};
});
labelMap.clear();resetMarkdownCounters();
for(const {doc} of docs)recursiveProcessTextMarkdown(doc.documentElement,[]);
resetMarkdownCounters();const content=[];
for(const {file,doc} of docs){const output=[];recursiveProcessTextMarkdown(doc.documentElement,output);content.push(finalizeMarkdown(output.join(''))+'\n\n'+takeFootnotes());}
writeFileSync(join(root,'source/sicp-canonical.md'),content.join('\n').replace(/\n{3,}/g,'\n\n').trim()+'\n');
console.log('Canonical Scheme text generated from',files.length,'XML files.');

const snippets=[];
for(const {file,doc} of docs){for(const snippet of Array.from(doc.getElementsByTagName('SNIPPET'))){
 const direct=tag=>Array.from(snippet.childNodes).filter(n=>n.nodeName===tag);
 const code=extractCode(snippet.getElementsByTagName('SCHEME')[0]);
 const name=direct('NAME')[0]?.textContent.trim();
 if(!code)continue;
 let excluded=false;for(let n=snippet.parentNode;n;n=n.parentNode)if(['JAVASCRIPT','SOLUTION','WEB_ONLY'].includes(n.nodeName))excluded=true;
 snippets.push({name:name??null,code,requires:direct('REQUIRES').map(n=>n.textContent.trim()),file:file.slice(xml.length+1),excluded});
}}
writeFileSync(join(root,'source/snippets.json'),JSON.stringify(snippets,null,2)+'\n');

// A second rendering adds semantic citation markup without modifying the
// canonical text used for the independent PDF conformity audit.
enableBibliographyLinks(true);resetMarkdownCounters();
const linked=[];
for(const {doc} of docs){const output=[];recursiveProcessTextMarkdown(doc.documentElement,output);linked.push(finalizeMarkdown(output.join(''))+'\n\n'+takeFootnotes());}
mkdirSync(join(root,'.generated'),{recursive:true});

// Some citations in the Scheme PDF point to updated editions whose notices
// are only present in the XML JavaScript branch. Add those exact notices,
// identify the supplement, and keep the PDF's citation wording unchanged.
for(const key of new Set(bibliographyCitations.map(c=>c.key))){
 if(bibliographyEntries.some(e=>e.key===key))continue;
 const definition=docs.flatMap(({doc})=>Array.from(doc.getElementsByTagName('REFERENCE'))).find(n=>n.getAttribute('NAME')===key);
 if(!definition)throw Error('Citation has no source bibliography entry: '+key);
 recursiveProcessTextMarkdown(definition.cloneNode(true),[]);
 const entry=bibliographyEntries.at(-1);
 entry.supplemental=true;
 entry.provenance='Exact notice from the original XML, omitted by its Scheme bibliography branch but cited in the supplied PDF.';
}
for(const [key,author,year] of [['EDW19','Edwards','2019'],['KNU97A','Knuth','1997a']]){
 const definition=docs.flatMap(({doc})=>Array.from(doc.getElementsByTagName('REFERENCE'))).find(n=>n.textContent.trim().startsWith(author)&&n.textContent.includes(year));
 if(!definition)throw Error('Missing original XML notice '+key);
 const clone=definition.cloneNode(true);clone.setAttribute('NAME',key);
 recursiveProcessTextMarkdown(clone,[]);
 Object.assign(bibliographyEntries.at(-1),{supplemental:true,provenance:'Exact notice from the original XML, omitted by its Scheme bibliography branch but cited in the supplied PDF.'});
}
bibliographyEntries.push(...restoredBibliography);
const linkedResult=linkUnmarkedCitations(linked.join('\n').replace(/\n{3,}/g,'\n\n').trim()+'\n',bibliographyEntries);
bibliographyCitations.push(...linkedResult.citations);
writeFileSync(join(root,'.generated/sicp-linked.md'),linkedResult.markdown);
const textHash=value=>createHash('sha256').update(value.replace(/\s+/g,' ').trim()).digest('hex');
const canonicalTextSha256=textHash(readFileSync(join(root,'source/sicp-canonical.md'),'utf8'));
const plainLinked=linkedResult.markdown.replace(/<!--\/?tp-exercise:[\d.]+-->/g, "").replace(/<!--\/?tp-figure(?::[\d.]+)?-->/g, "").replace(/:tp-ref:\{href="@[^"]+" label="([^"]*)"\}/g,(_,label)=>label.replaceAll('&quot;','"').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&'));
const linkedTextSha256=textHash(plainLinked);
if(canonicalTextSha256!==linkedTextSha256)throw Error('Citation markup changed the original reading text');
writeFileSync(join(root,'bibliography.json'),JSON.stringify({canonicalTextSha256,linkedTextSha256,entries:bibliographyEntries,citations:bibliographyCitations},null,2)+'\n');
enableBibliographyLinks(false);

// Locate original index metadata without changing the canonical reading text
// or the source offsets used by the verified Scheme cells.
enableBibliographyLinks(true);enableIndexMarkup(true);resetMarkdownCounters();
const indexed=[];
for(const {file,doc} of docs){indexSourceFile(file.slice(xml.length+1));const output=[];recursiveProcessTextMarkdown(doc.documentElement,output);indexed.push(finalizeMarkdown(output.join(''))+'\n\n'+takeFootnotes());}
const unrecorded=[];
for(const {file,doc} of docs){for(const node of Array.from(doc.getElementsByTagName('INDEX'))){
 let excluded=false;for(let n=node.parentNode;n;n=n.parentNode)if(n.nodeName.startsWith('JAVASCRIPT')||['SOLUTION','WEB_ONLY','EXCLUDE'].includes(n.nodeName)||(n.nodeName==='SNIPPET'&&n.getAttribute('HIDE')==='yes'))excluded=true;
 if(!excluded&&!indexWasRecorded(node))unrecorded.push({file:file.slice(xml.length+1),xml:node.toString()});
}}
writeFileSync(join(root,'.generated/index-unrecorded.json'),JSON.stringify(unrecorded,null,2)+'\n');
const indexedText=indexed.join('\n').replace(/\n{3,}/g,'\n\n').trim()+'\n';
const plain=linkedResult.markdown;
function project(text){
 const chars=[],offsets=[0],markers=[];let cursor=0;
 const add=(value,end)=>{for(let i=0;i<value.length;i++)if(!/\s/.test(value[i])){chars.push(value[i]);offsets.push(end??cursor+i+1);}};
 for(const match of text.matchAll(/<!--tp-index:([^>]+)-->|:tp-ref:\{href="@[^"]+" label="([^"]*)"\}/g)){
  add(text.slice(cursor,match.index));
  if(match[1])markers.push({id:match[1],position:chars.length});
  else add(match[2].replaceAll('&quot;','"').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&'),match.index+match[0].length);
  cursor=match.index+match[0].length;
 }
 add(text.slice(cursor));return {text:chars.join(''),offsets,markers};
}
const originalProjection=project(plain),indexProjection=project(indexedText);
if(originalProjection.text!==indexProjection.text){let i=0;while(originalProjection.text[i]===indexProjection.text[i])i++;throw Error('Index pass changed reading text: '+originalProjection.text.slice(i,i+80)+' / '+indexProjection.text.slice(i,i+80));}
for(const marker of indexProjection.markers)indexRecords.find(r=>r.id===marker.id).offset=originalProjection.offsets[marker.position];
// Cross-references are index-only records, not occurrences in the reading text.
indexSourceFile('others/06see06.xml');
const crossXml=readFileSync(join(xml,'others/06see06.xml'),'utf8');
const crossDoc=new DOMParser().parseFromString('<ROOT>'+crossXml+'</ROOT>','text/xml');
recursiveProcessTextMarkdown(crossDoc.documentElement.firstChild,[]);
writeFileSync(join(root,'index-records.json'),JSON.stringify(indexRecords,null,2)+'\n');
enableIndexMarkup(false);enableBibliographyLinks(false);

const exerciseSources=exerciseRecords.map(({number,node})=>({number,xml:node.toString(),solution:renderExerciseSolution(Array.from(node.childNodes).find(n=>n.nodeName==='SOLUTION'))}));
writeFileSync(join(root,'.generated/exercise-sources.json'),JSON.stringify(exerciseSources,null,2)+'\n');

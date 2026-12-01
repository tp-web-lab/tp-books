import {createHash} from 'node:crypto';
import replaceTagWithSymbol from './upstream/processingFunctions/replaceTagWithSymbol.js';
export const indexRecords=[];
let enabled=false,seen=new WeakSet(),sourceFile='';
export function enableIndexMarkup(value){enabled=value;seen=new WeakSet();indexRecords.length=0;}
export function indexSourceFile(value){sourceFile=value;}
const skipped=new Set(['#comment','ORDER','SUBINDEX','SEE','SEEALSO','OPEN','CLOSE','FRAGILE','ECMA','PLR','JAVASCRIPT','WEB_ONLY','SOLUTION']);
const macros={PRIMITIVE:'primitive functions (ECMAScript equivalent in parentheses; those marked ns are not in the ECMAScript standard)',OPERATOR:'operators (ECMAScript may allow additional operand type combinations)',FUNCTION:'function (Scheme)',PARSING:'parsing Scheme'};
export function indexText(node){
 if(!node)return '';
 if(skipped.has(node.nodeName))return '';
 if(node.nodeType===3)return node.nodeValue;
 if(macros[node.nodeName])return macros[node.nodeName];
 if(node.nodeName==='SPLITINLINE'){const selected=[...node.childNodes].find(n=>n.nodeName==='SCHEME');return selected?indexText(selected):[...node.childNodes].map(indexText).join('');}
 const symbol=[];if(replaceTagWithSymbol(node,symbol))return symbol.join('');
 return [...node.childNodes].map(indexText).join('');
}
export function cleanIndexText(text){
 return text.replace(/\\(?:texttt|textit|textbf|emph|mathrm|textrm)\{([^{}]*)\}/g,'$1').replace(/\\(?:tt|it|em|textbf)\b\s*/g,'')
 .replace(/\\(pi|theta|lambda|Sigma|mapsto)\b/g,(_,n)=>({pi:'π',theta:'θ',lambda:'λ',Sigma:'Σ',mapsto:'↦'})[n])
 .replace(/\\ln\b/g,'ln').replace(/\\ldots\b/g,'...').replace(/"\|"\|/g,'||').replace(/\\mhyphen(?:\{\})?/g,'-').replace(/\\([_&%#$])/g,'$1').replace(/\\[,;! ]/g,' ')
 .replace(/[{}$]/g,'').replace(/``|''/g,'"').replace(/&#8288;/g,'').replace(/\s+/g,' ').trim();
}
const direct=(node,tag)=>[...node.childNodes].find(n=>n.nodeName===tag);
const textOf=node=>cleanIndexText(node?[...node.childNodes].map(indexText).join(''):'');
export function recordIndex(node){
 if(!enabled||seen.has(node))return '';
 seen.add(node);
 const parts=[];
 for(let n=node;n;n=direct(n,'SUBINDEX')){
  const title=textOf(n);if(!title)throw Error('Empty index term in '+sourceFile+': '+node.toString());
  const code=direct(n,'USE')||direct(n,'DECLARATION');
  parts.push({title,sortKey:textOf(direct(n,'ORDER'))||(code?textOf(code).replaceAll('_',' '):title.replaceAll('-',' '))});
 }
 const contexts=[];for(let n=node.parentNode;n;n=n.parentNode)if(['FOOTNOTE','EXERCISE','FIGURE','SNIPPET'].includes(n.nodeName))contexts.push(n.nodeName);
 const record={id:'index-occ-'+String(indexRecords.length+1).padStart(4,'0'),parts,see:textOf(direct(node,'SEE')),seeAlso:textOf(direct(node,'SEEALSO')),range:node.getElementsByTagName('OPEN').length?'start':node.getElementsByTagName('CLOSE').length?'end':null,source:sourceFile,contexts};
 indexRecords.push(record);return '<!--tp-index:'+record.id+'-->';
}
export function codeIndexes(node){
 if(!enabled||!node)return '';
 const out=[];function walk(n){if(n.nodeName.startsWith('JAVASCRIPT')||['WEB_ONLY','SOLUTION','#comment'].includes(n.nodeName))return;if(n.nodeName==='INDEX'){out.push(recordIndex(n));return;}for(const child of n.childNodes??[])walk(child);}walk(node);return out.join('');
}
export const indexKey=parts=>'sicp-index-'+createHash('sha256').update(JSON.stringify(parts)).digest('hex').slice(0,16);

export const indexWasRecorded=node=>seen.has(node);

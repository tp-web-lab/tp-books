import {readFileSync,writeFileSync} from 'node:fs';
const root=new URL('../',import.meta.url);
const catalog=JSON.parse(readFileSync(new URL('section-headings.json',root)));
/** Original heading IDs were recorded with the parser before removing printed numbers. */
export function numberBookSections(){
 for(const page of [...new Set(catalog.map(h=>h.page))]){
  const path=new URL('public/docs/'+page,root);
  let text=readFileSync(path,'utf8');
  if(/^sectionNumbering:/m.test(text))continue;
  const expected=catalog.filter(h=>h.page===page);let count=0;
  text=text.replace(/^(#{1,6}) (.+)$/gm,(_line,hashes,title)=>{
   const match=/^(\d+(?:\.\d+)*) (.+)$/.exec(title);
   if(!match)return `${hashes} ${title} {.unnumbered}`;
   const record=expected[count++];
   if(record?.number!==match[1]||record.level!==hashes.length)throw Error('Unexpected heading in '+page+': '+title);
   return `${hashes} ${match[2]} {#${record.id}}`;
  });
  if(count!==expected.length)throw Error('Missing headings in '+page);
  const config=`sectionNumbering:\n  enabled: true\n  maxLevel: ${Math.max(...expected.map(h=>h.level))}\n  start: [${expected[0].number.split('.').join(', ')}]\n`;
  text=text.replace(/^---\n/,'---\n'+config);
  writeFileSync(path,text);
 }
}
/** Reconstruct original printed titles only for text-conformity audits. */
export function restoreSectionLabels(text){
 return text.replace(/^(#{1,6}) (.+) \{#([^}]+)\}$/gm,(_all,hashes,title,id)=>{
  const record=catalog.find(h=>h.id===id);
  return record?`${hashes} ${record.number} ${title}`:_all;
 }).replace(/^(#{1,6} .+) \{\.unnumbered\}$/gm,'$1');
}

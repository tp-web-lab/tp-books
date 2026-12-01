import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {expandExerciseSources} from './exercise-files.mjs';
/** Add navigation to actual book pages, never to external question definitions. */
export function decorateBookPages(root=new URL('../',import.meta.url)){
 const pages=new Set(JSON.parse(readFileSync(new URL('pages.json',root))).map(p=>p.file));
 for(const file of readdirSync(new URL('public/docs/',root)).filter(f=>f.endsWith('.md')&&!['sidebar.md','navbar.md'].includes(f))){
  const path=new URL('public/docs/'+file,root);
  let text=readFileSync(path,'utf8').replace(/\n*<!-- tp-local-lists:start -->[\s\S]*?<!-- tp-local-lists:end -->\n*/g,'\n');
  if(!text.includes('<tp-toc position="end" expand-all></tp-toc>'))text=text.replace(/^(#{1,2} .+)$/m,'$1\n\n<tp-toc position="end" expand-all></tp-toc>');
  if(pages.has(file)){
   const content=expandExerciseSources(text,root);
   const lists=[
    ['Figures','figure[data-sicp-figure]',/:::::::: figure \{[^\n]*data-sicp-figure/.test(content)],
    ['Examples','tp-scheme[id^="example-"]',/::: tp-scheme \{[^\n]*id="example-/.test(content)],
    ['Exercises','[data-sicp-exercise]',/data-sicp-exercise/.test(content)],
   ].filter(([, ,present])=>present);
   if(lists.length)text=text.trimEnd()+'\n\n<!-- tp-local-lists:start -->\n'+lists.map(([name,selector])=>`\n## ${name} on this page${text.includes("sectionNumbering:")?" {.unnumbered}":""}\n\n<tp-listof selector='${selector}'></tp-listof>\n`).join('')+'\n<!-- tp-local-lists:end -->\n';
  }
  writeFileSync(path,text);
 }
}

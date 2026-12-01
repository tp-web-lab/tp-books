import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
/** Replace printed labels by document counters; retain original IDs for links. */
export function numberBookFigures(root=new URL('../',import.meta.url)) {
 const docs=new URL('public/docs/',root);
 const files=[...readdirSync(docs).filter(f=>f.endsWith('.md')), ...readdirSync(new URL('exercises/',docs)).filter(f=>f.endsWith('.md')).map(f=>'exercises/'+f)];
 for(const file of files){
  const path=new URL(file,docs);let text=readFileSync(path,'utf8');
  const first=/\*\*Figure (\d+)\.(\d+)\.\*\*/.exec(text);
  if(!first)continue;
  let next=Number(first[2]);const prefix=first[1]+'.';
  text=text.replace(/(:::::::: figure \{id="sicp-figure-(\d+)-(\d+)(?:-\d+)?" data-sicp-figure)\}([\s\S]*?)(\*\*Figure [\d.]+\.\*\*)[ \t]*/g,(_all,opening,chapter,number,body)=>{
   if(chapter+'.'!==prefix)throw Error('Mixed chapters in '+file);
   const value=Number(number),override=value===next?'':` data-number="${value}"`;next=value+1;
   return `${opening} data-numbering="figure"${override}}${body}`;
  });
  const config=`figureNumbering:\n  enabled: true\n  start: ${first[2]}\n  prefix: "${prefix}"\n`;
  if(text.startsWith('---\n'))text=text.replace('---\n','---\n'+config);else text='---\n'+config+'---\n\n'+text;
  writeFileSync(path,text);
 }
}
/** Restore printed labels only for original-text audits, never for rendering. */
export function restoreFigureLabels(text){
 return text.replace(/:::::::: figure \{id="(sicp-figure-(\d+)-(\d+)(?:-\d+)?)" data-sicp-figure data-numbering="figure"(?: data-number="\d+")?\}([\s\S]*?::::::: figcaption\n)([ \t]*)/g,(_all,id,chapter,number,body,indent)=>`:::::::: figure {id="${id}" data-sicp-figure}${body}${indent}**Figure ${chapter}.${number}.** `);
}

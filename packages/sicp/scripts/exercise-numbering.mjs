import {readFileSync,writeFileSync} from 'node:fs';
const root=new URL('../',import.meta.url);
export function numberBookExercises(){
 const pages=JSON.parse(readFileSync(new URL('pages.json',root)));
 for(const page of pages){
  const file=new URL('public/docs/'+page.file,root);let text=readFileSync(file,'utf8');
  if(/^exerciseNumbering:/m.test(text))continue;
  const matches=[...text.matchAll(/id="sicp-exercise-(\d+)-(\d+)"/g)];
  if(!matches.length)continue;
  const chapter=matches[0][1];let next=Number(matches[0][2]);
  text=text.replace(/:strong:`Exercise [\d.]+\.`(?=\{id="sicp-exercise-)/g,':strong:` `');
  text=text.replace(/id="sicp-exercise-(\d+)-(\d+)" title="Exercise [\d.]+" data-sicp-exercise/g,(_all,ch,n)=>{
   if(ch!==chapter)throw Error('Mixed exercise chapters');
   const override=Number(n)===next?'':` data-number="${n}"`;next=Number(n)+1;
   return `id="sicp-exercise-${ch}-${n}" data-sicp-exercise data-numbering="exercise"${override}`;
  });
  const config=`exerciseNumbering:\n  enabled: true\n  start: ${matches[0][2]}\n  prefix: "${chapter}."\n`;
  text=text.startsWith('---\n')?text.replace('---\n','---\n'+config):'---\n'+config+'---\n\n'+text;
  writeFileSync(file,text);
 }
}
export function restoreExerciseLabels(text){
 return text.replace(/:strong:` `\{id="sicp-exercise-(\d+)-(\d+)" data-sicp-exercise data-numbering="exercise"(?: data-number="\d+")?\}/g,(_all,ch,n)=>`:strong:\`Exercise ${ch}.${n}.\`{id="sicp-exercise-${ch}-${n}" title="Exercise ${ch}.${n}" data-sicp-exercise}`);
}

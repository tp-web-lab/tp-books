import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync,readdirSync} from 'node:fs';import {expandExerciseSources} from './exercise-files.mjs';
const root=new URL('../',import.meta.url),read=p=>readFileSync(new URL(p,root),'utf8');
test('Every book page has its expanded TOC immediately below its title',()=>{
 for(const file of readdirSync(new URL('public/docs/',root)).filter(f=>f.endsWith('.md')&&!['sidebar.md','navbar.md'].includes(f))){
  const text=read('public/docs/'+file);assert.match(text,/^#{1,2} .+\n\n<tp-toc position="end" expand-all><\/tp-toc>/m,file);
  assert.equal((text.match(/<tp-toc position="end" expand-all>/g)||[]).length,1,file);
 }
});
test('Reading pages have local lists only for the objects they contain',()=>{
 for(const page of JSON.parse(read('pages.json'))){
  const text=read('public/docs/'+page.file),body=expandExerciseSources(text.split('<!-- tp-local-lists:start -->')[0],root);
  for(const [name,pattern] of [['Figures',/:::::::: figure \{[^\n]*data-sicp-figure/],['Examples',/::: tp-scheme \{[^\n]*id="example-/],['Exercises',/data-sicp-exercise/]])assert.equal(text.includes('## '+name+' on this page'),pattern.test(body),page.file+' '+name);
 }
});

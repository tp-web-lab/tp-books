import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {exercisePrompt} from './exercise-files.mjs';
const root=new URL('../',import.meta.url), read=name=>readFileSync(new URL(name,root),'utf8');
const records=JSON.parse(read('exercises.json'));
test('All 357 exercises are classified and the 257 programming definitions retain their original prompts',()=>{
 assert.equal(records.length,357);assert.equal(new Set(records.map(r=>r.number)).size,357);
 assert.equal(records.filter(r=>r.kind==='interpreter').length,160);assert.equal(records.filter(r=>r.kind==='playground').length,97);
 for(const r of records.filter(r=>r.file)){
  const source=read('public/docs/'+r.file);
  for(const field of ['Title','Prompt','Solution','Query'])assert.match(source,new RegExp('\\n'+field+'\\n:'));
  assert.match(source,/TP proposed solution/);
  assert.equal(createHash('sha256').update(exercisePrompt(source)).digest('hex'),r.promptSha256,r.number);
  assert.ok(read('public/docs/'+r.page).includes('src="'+r.file+'"'),r.number);
 }
});
test('Playground exercises separate the book reference implementation from the learner file',()=>{
 for(const r of records.filter(r=>r.project)){
  const project=JSON.parse(read('public/docs/'+r.project));
  assert.equal(project.entry,'/exercise.scm');assert.equal(project.files.length,2);
  const reference=project.files.find(f=>f.path==='/reference.scm');assert.ok(reference.content.length>500);
  const main=project.files.find(f=>f.path===project.entry);assert.match(main.content,/load-project "\/reference.scm"/);
  assert.match(main.content,/implement the requested program/);
 }
});

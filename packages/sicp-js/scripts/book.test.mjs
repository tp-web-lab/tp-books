import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const root=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,root),'utf8'),m=JSON.parse(read('manifest.json'));
test('all five chapters and all 356 source exercises are retained',()=>{assert.deepEqual([...new Set(m.pages.map(p=>p.id.split('.')[0]))],['1','2','3','4','5']);assert.equal(m.exercises.length,356);assert.equal(new Set(m.exercises.map(e=>e.number)).size,356);assert.deepEqual(m.unhandled,{});});
test('every interactive example loads a real source and has a separate query',()=>{for(const e of m.examples.filter(e=>e.source)){assert.ok(read('public/docs/'+e.source).trim(),e.id);assert.ok(e.query.trim(),e.id);assert.ok(read('public/docs/'+e.page).includes('id="example-'+e.id+'"'));}});
for(const e of m.exercises.filter(e=>e.test))test('exercise '+e.number+': supplied solution passes and wrong answer fails',()=>{
 const testCode=read('public/docs/'+e.test);function execute(source){let ran=0;vm.runInNewContext(source+'\n'+testCode,{console:{log(){}},describe:(_n,f)=>f(),it:(_n,f)=>{ran++;f();},chai:{expect:value=>({to:{equal:expected=>assert.equal(value,expected)}})}},{timeout:1000});assert.ok(ran>0);}
 execute(read('public/docs/'+e.solution));assert.throws(()=>execute('function run_exercise(){return "wrong answer";}'));
 const question=read('public/docs/'+e.file);assert.ok(question.includes('Feedback\n: `'+e.test.split('/').at(-1)+'`'));assert.ok(question.includes('mode=raw}'));
});
test('index references have definitions and real occurrence anchors',()=>{const index=JSON.parse(read('reports/index-catalog.json'));const keys=new Set(index.entries.map(e=>e.ref));for(const e of index.entries){if(e.parent)assert.ok(keys.has(e.parent));for(const x of [...e.see,...e.seeAlso])assert.ok(keys.has(x.ref));}for(const o of index.occurrences)assert.ok(read('public/docs/'+o.page).includes('id="'+o.id+'"'));});
test('image files exist and local chapter links resolve',()=>{const pages=new Set([...m.pages.map(p=>p.file),'cover.md','references.md','index.md','examples.md','exercises.md','notes.md','figures.md']);for(const p of m.pages){const text=read('public/docs/'+p.file);for(const match of text.matchAll(/\]\(docs\/(images\/[^)]+)\)/g))assert.ok(fs.existsSync(new URL('public/docs/'+match[1],root)),match[1]);for(const match of text.matchAll(/href="([1-5](?:\.\d+)*\.md)(?:#[^"]*)?"/g))assert.ok(pages.has(match[1]),match[1]);}});

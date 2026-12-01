import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const c=JSON.parse(read('reports/index-catalog.json'));
const entries=new Map(c.entries.map(e=>[e.ref,e]));
test('Python index retains hierarchical entries with local definitions and unique occurrence anchors',()=>{
 assert.deepEqual(c.unmapped,[]);
 assert.ok(c.entries.length>1900);assert.ok(c.occurrences.length>2200);
 assert.equal(new Set(c.occurrences.map(o=>o.id)).size,c.occurrences.length);
 for(const e of c.entries){
  if(e.parent)assert.deepEqual(entries.get(e.parent)?.path,e.path.slice(0,-1));
  for(const target of [...e.see,...e.seeAlso])assert.ok(entries.has(target.ref));
  assert.doesNotMatch(e.title,/ECMAScript|JavaScript|temporal dead zone|^define$|^undefined$|^const \(keyword\)$/i);
 }
 for(const o of c.occurrences){
  const text=read('public/docs/'+o.page);
  assert.equal(text.split(`id="${o.id}"`).length-1,1,o.id);
  assert.ok(text.includes(`<tp-ref href="!${o.ref}" silent id="${o.id}"></tp-ref>`));
  assert.ok(text.includes(`<tp-index ref="${o.ref}"`));
  for(const block of text.matchAll(/```[^\n]*\n([\s\S]*?)```/g))assert.ok(!block[1].includes(o.id));
 }
 assert.match(read('public/docs/index.md'),/tp-global-listof selector="tp-index" merge group-by="letter"/);
 assert.match(read('public/docs/sidebar.md'),/\[Index\]\(index.md\)/);
});
test('Python index adapts bindings and keywords while retaining pedagogical helper functions',()=>{
 const title=s=>c.entries.find(e=>e.path.length===1&&e.title===s);
 for(const s of ['assignment','function definition','function (Python)','lambda expression','None (keyword)','global (keyword)','nonlocal (keyword)','pair (book helper)'])assert.ok(title(s),s);
 for(const s of ['global (keyword)','nonlocal (keyword)'])assert.ok(c.occurrences.some(o=>o.ref===title(s).ref&&o.page==='3.1.1.md'));
 assert.ok(!title('math_random (built-in function)'));
 assert.ok(title('random_random (standard-library alias)'));
 assert.ok(c.entries.some(e=>e.see.length));assert.ok(c.entries.some(e=>e.seeAlso.length));
});

test('Ten scoped cross-reference adaptations resolve to the published Python passages',()=>{
 assert.equal(c.restoredCrossReferences.length,10);
 assert.equal(c.crossReferencesExcluded.length,40);
 for(const r of c.restoredCrossReferences){
  const source=entries.get(r.sourceRef),target=entries.get(r.targetRef);
  assert.ok(source&&target);
  assert.ok([...source.see,...source.seeAlso].some(t=>t.ref===r.targetRef));
  assert.deepEqual(c.occurrences.filter(o=>o.ref===r.targetRef).map(o=>[o.page.replace(/\.md$/,''),o.context.paragraph]).sort(),r.passages.toSorted());
 }
 for(const title of ['break (keyword)','continue (keyword)'])assert.ok(c.restoredCrossReferences.some(e=>e.from[0]===title&&e.addedExplanation));
 assert.ok(!c.entries.some(e=>e.path.join(' > ')==='syntax > abstract'));
 assert.ok(c.entries.some(e=>e.path.join(' > ')==='syntax > symbolic expression representation'));
});

test('Four previously unexplained concepts have explicit Python explanations',()=>{
 const additions=c.restoredCrossReferences.filter(r=>r.addedExplanation);
 assert.equal(additions.length,4);
 for(const r of additions){
  for(const [page,anchor] of r.passages)assert.ok(read('public/docs/'+page+'.md').includes(`<span id="${anchor}"></span>`));
 }
 assert.match(read('public/docs/2.2.1.md'),/flat Python list is not a replacement for this linked-list abstraction/);
 assert.match(read('public/docs/1.2.1.md'),/break.*exits the innermost loop immediately/);
 assert.match(read('public/docs/1.2.1.md'),/continue.*skips the rest of the current iteration/);
});

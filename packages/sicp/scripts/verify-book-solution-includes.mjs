import {chromium} from '@playwright/test';import {readFileSync,writeFileSync} from 'node:fs';import assert from 'node:assert/strict';
const root=new URL('../',import.meta.url),records=JSON.parse(readFileSync(new URL('exercises.json',root))).filter(r=>r.file);
const base=process.env.BOOK_URL||'http://127.0.0.1:4344/';const browser=await chromium.launch(),page=await browser.newPage();await page.routeWebSocket('**',()=>{});const results=[];
try{for(const file of [...new Set(records.map(r=>r.page))]){
 const expected=records.filter(r=>r.page===file);const ids=expected.map(r=>'sicp-exercise-'+r.number.replace('.','-'));
 await page.goto(base+'#/'+file);
 await page.waitForFunction(ids=>ids.every(id=>{const q=document.getElementById(id);return q?.definitionLoaded&&q.querySelector('[data-tp-question-solution-content] pre code.language-scheme');}),ids,{timeout:120000});
 const actual=await page.evaluate(ids=>ids.map(id=>document.getElementById(id).querySelector('[data-tp-question-solution-content] pre code.language-scheme').textContent),ids);
 for(let i=0;i<expected.length;i++){
  const r=expected[i];assert.equal(actual[i].trimEnd(),readFileSync(new URL('public/docs/exercises/exercise-'+r.number.replace('.','-')+'.solution.scm',root),'utf8').trimEnd(),r.number);
  results.push({exercise:r.number,page:file,passed:true});
 }
 console.log(file,expected.length,'included solutions verified');
}writeFileSync(new URL('book-solution-includes-verification.json',root),JSON.stringify({date:new Date().toISOString(),base,distribution:'built book',results},null,2)+'\n');console.log(results.length+' solutions verified in the built book');}finally{await browser.close();}

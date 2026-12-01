import assert from 'node:assert/strict';
import {chromium} from '@playwright/test';
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1000,height:420}});
await page.routeWebSocket('**',()=>{});
const base=process.env.BOOK_URL??'http://127.0.0.1:4340/';
async function checkCurrent(filename){
 await page.waitForFunction(filename=>{
  const tree=document.querySelector('.tp-markdown-multi-pages-sidebar-tree');
  const link=tree?.querySelector('a[aria-current="page"]');
  if(!link?.getAttribute('href')?.includes(filename))return false;
  for(let item=link.closest('li');item&&tree.contains(item);item=item.parentElement?.closest('li'))if(item.querySelector(':scope > ul')&&item.getAttribute('data-expanded')!=='true')return false;
  const sidebar=tree.closest('.tp-markdown-multi-pages-sidebar');
  const r=link.getBoundingClientRect(),s=sidebar.getBoundingClientRect();
  return r.height>0&&r.top>=s.top-1&&r.bottom<=s.bottom+1&&r.right>s.left&&r.left<s.right;
 },filename,{timeout:30000});
}
try{
 await page.goto(base+'#/32-5-5-compilation.md');await checkCurrent('32-5-5-compilation.md');
 assert.equal(await page.locator('.tp-markdown-multi-pages-sidebar-tree li[data-expanded="true"]').count(),1);
 const sidebar=page.locator('.tp-markdown-multi-pages-sidebar');
 assert.ok(await sidebar.evaluate(e=>e.scrollTop>0));
 await page.evaluate(()=>{location.hash='/07-1-1-the-elements-of-programming.md'});await checkCurrent('07-1-1-the-elements-of-programming.md');
 assert.equal(await page.locator('.tp-markdown-multi-pages-sidebar-tree li[data-expanded="true"]').count(),2);
 await page.evaluate(()=>{location.hash='/13-2-3-symbolic-data.md'});await checkCurrent('13-2-3-symbolic-data.md');
 await page.goBack();await checkCurrent('07-1-1-the-elements-of-programming.md');
 await page.goForward();await checkCurrent('13-2-3-symbolic-data.md');
 await sidebar.evaluate(e=>{e.scrollTop=0});
 await page.evaluate(()=>document.querySelector('tp-markdown-multi-pages').removeAttribute('menu'));
 await sidebar.waitFor({state:'hidden'});
 await page.evaluate(()=>document.querySelector('tp-markdown-multi-pages').setAttribute('menu',''));
 await checkCurrent('13-2-3-symbolic-data.md');
 console.log('Direct links, page changes, Back/Forward, menu reopening and preserved branch choices verified.');
}finally{await browser.close();}

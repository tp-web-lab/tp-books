import {chromium} from '@playwright/test';
import {createServer} from 'node:http';
import {readFileSync,writeFileSync} from 'node:fs';
import {extname} from 'node:path';
import assert from 'node:assert/strict';
const root=new URL('../../home/dist/',import.meta.url);
const server=createServer((req,res)=>{const path=new URL(req.url,'http://localhost').pathname;const file=new URL('.'+path+(path.endsWith('/')?'index.html':''),root);if(!file.href.startsWith(root.href)){res.writeHead(403);res.end();return;}try{res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.wasm':'application/wasm','.svg':'image/svg+xml','.json':'application/json'})[extname(file.pathname)]||'text/plain');res.end(readFileSync(file));}catch{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port+'/';
const browser=await chromium.launch({channel:'chrome'}),page=await browser.newPage();
const report={checkedAt:new Date().toISOString(),browser:browser.version()};
try{
 await page.goto(base);await page.getByRole('heading',{name:'TP Books',exact:true}).waitFor();
 await page.locator('main a[href="sicp-py.md"]').click();await page.getByRole('heading',{name:'SICPy — Python edition',exact:true}).waitFor();
 await page.getByRole('link',{name:'Read chapters 1–3',exact:true}).click();await page.getByRole('heading',{name:'SICPy',exact:true}).waitFor();assert.equal(new URL(page.url()).pathname,'/sicp-py/');report.collectionLink=true;
 await page.goto(base+'sicp-py/#/1.1.1.md');await page.getByRole('heading',{name:'1.1.1 Expressions',exact:true}).waitFor();
 const output=await page.evaluate(async()=>{const c=document.querySelector('main tp-python');const start=Date.now();while(!c?.querySelector('tp-code-editor')?.getValue()?.trim()){if(Date.now()-start>60000)throw Error('Book example source did not load');await new Promise(r=>setTimeout(r,50));}await c.run();return c.querySelector('.tp-interpreter-output')?.textContent;});assert.ok(output);assert.doesNotMatch(output,/ModuleNotFoundError|Traceback/);report.embeddedExampleOutput=output;
 const previous=page.url();await page.locator('tp-button[data-books-home]').click();await page.getByRole('heading',{name:'TP Books',exact:true}).waitFor();assert.equal(new URL(page.url()).pathname,'/');await page.goBack();await page.getByRole('heading',{name:'1.1.1 Expressions',exact:true}).waitFor();assert.equal(page.url(),previous);report.homeAndBack=true;
 await page.goto(base+'#/sicp-py-audit.md');await page.getByRole('heading',{name:'SICPy — adaptation and verification',exact:true}).waitFor();const links=await page.locator('main a[href$=".json"]').evaluateAll(xs=>xs.map(a=>a.href));for(const url of links)assert.equal((await page.request.get(url)).status(),200,url);report.auditDownloads=links.length;
 report.passed=true;
}catch(error){report.passed=false;report.error=String(error.stack||error);process.exitCode=1;}finally{writeFileSync(new URL('../reports/collection.json',import.meta.url),JSON.stringify(report,null,2)+'\n');console.log(report);await browser.close();server.closeAllConnections();server.close();}

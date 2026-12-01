import { chromium } from '@playwright/test';
import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const root = new URL('../', import.meta.url);
const records = JSON.parse(readFileSync(new URL('exercises.json', root))).filter(r => r.file);
const base = process.env.BOOK_URL || 'http://127.0.0.1:4344/';
const browser = await chromium.launch();
const page = await browser.newPage();
await page.routeWebSocket('**', () => {});
const results = [];
try {
  for (const file of [...new Set(records.map(r => r.page))]) {
    const ids = records.filter(r => r.page === file).map(r => 'sicp-exercise-' + r.number.replace('.', '-'));
    await page.goto(base + '#/' + file);
    await page.waitForFunction(ids => ids.every(id => document.getElementById(id)?.definitionLoaded), ids, {timeout:120000});
    const checks = await page.evaluate(ids => ids.map(id => {
      const q = document.getElementById(id);
      const formulas = [...q.querySelectorAll('[data-tp-question-prompt-content] [data-mathjax-tex], [data-tp-question-solution-content] [data-mathjax-tex]')];
      return {id, formulas: formulas.length, missing: formulas.filter(f => !f.querySelector('svg')).map(f => f.getAttribute('data-mathjax-tex')), errors: [...q.querySelectorAll('[data-mml-node="merror"]')].map(e => e.textContent)};
    }), ids);
    for (const result of checks) {
      assert.deepEqual(result.missing, [], result.id);
      assert.deepEqual(result.errors, [], result.id);
      results.push({...result, page: file});
    }
    console.log(file, checks.reduce((n,r) => n+r.formulas, 0), 'formulas checked');
  }
  assert.ok(results.find(r => r.id === 'sicp-exercise-1-2')?.formulas > 0);
  writeFileSync(new URL('exercise-math-verification.json', root), JSON.stringify({date:new Date().toISOString(),base,results},null,2)+'\n');
  console.log(results.length, 'exercises;', results.reduce((n,r)=>n+r.formulas,0), 'formulas rendered');
} finally { await browser.close(); }

import hljs from 'highlight.js/lib/core';
import javascript from 'highlight.js/lib/languages/javascript';
hljs.registerLanguage('javascript', javascript);
export function highlightJavaScript(code) {
 code.classList.add('hljs', 'language-javascript');
 code.dataset.highlighted = 'yes';
 code.innerHTML = hljs.highlight(code.textContent, {language: 'javascript'}).value;
}

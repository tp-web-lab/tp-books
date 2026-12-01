import hljs from 'highlight.js/lib/core';
import scheme from 'highlight.js/lib/languages/scheme';

hljs.registerLanguage('scheme', scheme);

export function highlightScheme(code) {
 const source = code.textContent;
 code.classList.add('hljs', 'language-scheme');
 code.dataset.highlighted = 'yes';
 code.innerHTML = hljs.highlight(source, {language: 'scheme'}).value;
}

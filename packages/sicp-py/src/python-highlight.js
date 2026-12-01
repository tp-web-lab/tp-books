import hljs from 'highlight.js/lib/core';
import python from 'highlight.js/lib/languages/python';
hljs.registerLanguage('python', python);
export function highlightPython(code) {
 code.classList.add('hljs', 'language-python');
 code.dataset.highlighted = 'yes';
 code.innerHTML = hljs.highlight(code.textContent, {language: 'python'}).value;
}

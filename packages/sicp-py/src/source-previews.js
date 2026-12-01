import './source-previews.css';

// Load each file only when its link is hovered or receives keyboard focus.
let sequence = 0;
const previews = new WeakMap();
let components;
let highlighting;
async function preview(event) {
 const link = event.target.closest?.('a[data-sicpy-source-preview]');
 if (!link || (event.type === 'mouseover' && link.contains(event.relatedTarget))) return;
 components ??= Promise.all(['tooltip', 'include'].map(name => import(/* @vite-ignore */ new URL(`./@tp/tp-components/components/${name}/${name}.js`, document.baseURI).href)));
 await components;
 if (!link.isConnected || (!link.matches(':hover') && document.activeElement !== link)) return;
 let tooltip = previews.get(link);
 if (!tooltip) {
  link.id ||= `sicp-source-preview-${++sequence}`;
  tooltip = document.createElement('tp-tooltip');
  tooltip.className = 'sicp-source-preview';
  tooltip.setAttribute('anchor', `#${link.id}`);
  tooltip.setAttribute('placement', 'top');
  const content = document.createElement('tp-include');
  content.addEventListener('tp-include-load', async () => {
   const code = content.querySelector('pre > code');
   if (!code) return;
   code.parentElement.tabIndex = 0;
   code.parentElement.setAttribute('aria-label', `Python source: ${link.textContent}`);
   highlighting ??= import('./python-highlight.js');
   const {highlightPython} = await highlighting;
   highlightPython(code);
  });
  content.setAttribute('mode', 'raw');
  content.setAttribute('src', link.href);
  tooltip.append(content);
  link.after(tooltip);
  previews.set(link, tooltip);
 }
 tooltip.show();
}
document.addEventListener('mouseover', preview);
document.addEventListener('focusin', preview);

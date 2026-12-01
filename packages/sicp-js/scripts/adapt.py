from math_notation import render_pseudocode
from pathlib import Path
import json,re,html,ast,base64,hashlib
ROOT=Path(__file__).resolve().parents[1];DOC=ROOT/'public/docs'
pages=sorted(json.loads((ROOT/'reports/content.json').read_text()),key=lambda p:[int(n) for n in p['id'].split('.')]); page_ids={p['id'] for p in pages}
old={}
overrides=json.loads((ROOT/'scripts/overrides.json').read_text()) if (ROOT/'scripts/overrides.json').exists() else {}
manifest={'pages':[],'examples':[],'exercises':[],'unhandled':{},'duplicates':[]}
def esc(x):return html.escape(str(x),quote=True)
def clean(x):return re.sub(r'\s+',' ',x).strip()
def link(url):
 m=re.match(r'/sicpjs/([^#]+)(.*)',url or '')
 if m:return (m[1]+'.md'+m[2]) if m[1] in page_ids or m[1]=='references' else 'https://sourceacademy.org'+url
 return url or ''
loader=''
def exercise_links(text):
 text=text.replace('](docs/images/','](../images/')
 # A question source lives one directory below its chapter and images.
 return re.sub(r'(href|src)="((?:images/|[123](?:\.\d+)*\.md|references\.md)[^"]*)"',r'\1="../\2"',text)

def walk_nodes(nodes):
 for node in nodes:
  yield node
  yield from walk_nodes(node.get('child',[]))

def snippets(nodes):
 result=[]
 for n in nodes:
  if n.get('tag')=='SNIPPET' and n.get('code'):result.append(n)
  result+=snippets(n.get('child',[]))
 return result

ctx={};in_ex=False

def render(nodes,inline=False,allow_live=True):
 parts=[]
 for n in nodes:
  t=n.get('tag');body=n.get('body','');children=n.get('child',[]);ident=str(n.get('id','')).lstrip('#')
  if t=='TITLE':continue
  if t=='#text':parts.append(re.sub(r'\s+',' ',body));continue
  if t in ('TEXT','SUBHEADING','SUBSUBHEADING'):
   content=render(children,allow_live=allow_live).strip()
   if t=='TEXT' and ident:content='<span id="'+esc(ident)+'"></span>'+content
   parts.append(('\n\n'+('#### ' if t=='SUBHEADING' else '##### ' if t=='SUBSUBHEADING' else '')+content+(f' {{#{ident}}}' if t=='SUBHEADING' and ident else '')+'\n\n') if not inline else content);continue
  if t in ('EM','B'):parts.append(f'<{"em" if t=="EM" else "strong"}>{render(children,True,False)}</{"em" if t=="EM" else "strong"}>');continue
  if t in ('JAVASCRIPTINLINE','META','TT'):parts.append('<code>'+esc(body)+'</code>');continue
  if t=='LATEX':
   value=body.strip();display=value.startswith(('\\[','$$'))
   if value.startswith('\\['):value=value[2:-2]
   elif value.startswith('$$'):value=value[2:-2]
   elif value.startswith('$'):value=value[1:-1]
   parts.append('<tp-math'+(' displaystyle' if display else '')+' value="'+esc(value)+'"></tp-math>');continue
  if t in ('REF','LINK','FOOTNOTE_REF'):
   if t=='FOOTNOTE_REF':parts.append(f'<tp-ref href="^note-{ctx["id"]}-{esc(body)}"></tp-ref>')
   else:parts.append(f'<a href="{esc(link(n.get("href")))}">{esc(body) if body else render(children,True,False)}</a>')
   continue
  if t=='DISPLAYFOOTNOTE':parts.append(f'\n\n::: tp-note {{id="footnote-{n["count"]}" ref="note-{ctx["id"]}-{n["count"]}"}}\n{render(children,allow_live=False).strip()}\n:::\n\n');continue
  if t=='SNIPPET':
   code=n.get('body','').rstrip();record=None
   if allow_live and n.get('eval') and n.get('code'):
    key=f'{ctx["id"]}-{n["id"]}';filename=f'examples/example-{key}.js'
    record={'id':key,'page':ctx['id']+'.md','original':n['code'],'expected':n.get('expected'),**n.get('check',{'status':'no-query'})}
    if n.get('prepared') and record['status']=='executed':
     record.update({'source':filename,'query':n['prepared']['query']})
     (DOC/filename).write_text(n['prepared']['source'].rstrip()+'\n' if n['prepared']['source'].strip() else '// Evaluate the expression in the query field.\n')
    manifest['examples'].append(record)
   if record and record.get('source'):parts.append(f'\n\n<tp-javascript id="example-{record["id"]}" mode="simple" filename="{Path(record["source"]).name}" src="{record["source"]}" query="{esc(record["query"])}"></tp-javascript>\n\n')
   elif code:
    if ident:parts.append(f'\n\n<span id="example-{ctx["id"]}-{esc(ident)}"></span>\n\n')
    if n.get('latex'):
     parts.append(render_pseudocode(code))
    else:parts.append('\n\n```javascript\n'+code+'\n```\n\n')
   if n.get('output') is not None:parts.append('\n\n```text\n'+n['output']+'\n```\n\n')
   continue
  if t=='EXERCISE':
   num=n['title'].split()[-1];stem='exercise-'+num.replace('.','-')
   prompt=render(children,allow_live=False).strip();solution_text=render(n.get('solution',[]),allow_live=False).strip()
   candidates=[x for x in snippets(n.get('solution',[])) if x.get('prepared') and x.get('check',{}).get('status')=='executed' and x['check'].get('result') is not None]
   candidate=candidates[-1] if candidates else None
   programming=candidate is not None and candidate['check'].get('resultType') not in ('function','undefined')
   record={'number':num,'page':ctx['id']+'.md','programming':programming,'status':'interactive' if programming else 'reading','hasSourceSolution':bool(n.get('solution'))}
   if programming:
    record['file']=f'exercises/{stem}.md';record['solution']=f'exercises/{stem}.solution.js';record['test']=f'exercises/{stem}.test.js'
    prep=candidate['prepared'];source='function run_exercise() {\n'+''.join('  '+line+'\n' for line in prep['source'].splitlines())+'  return ('+prep['query']+');\n}\n'
    (DOC/record['solution']).write_text(source)
    expected=candidate['check']['result']
    (DOC/record['test']).write_text('describe("Exercise '+num+'", () => {\n  it("reproduces the supplied solution scenario", () => {\n    chai.expect(JSON.stringify(run_exercise())).to.equal('+json.dumps(expected)+');\n  });\n});\n')
    q='---\nmath: latexmath\n---\n\nTitle\n: '+n['title']+'\n\nPrompt\n:\n'+''.join('    '+line+'\n' for line in exercise_links(prompt).splitlines())
    q+='\nProgram\n:\n    ```javascript\n    function run_exercise() {\n      throw new Error("Implement this exercise");\n    }\n    ```\n\nQuery\n: `run_exercise()`\n\nFeedback\n: `'+stem+'.test.js`\n\nSolution\n:\n    **SICP proposed solution**\n\n    ```javascript\n    ::include{'+stem+'.solution.js mode=raw}\n    ```\n'
    if solution_text:q+='\n    '+exercise_links(solution_text).replace('\n','\n    ')+'\n'
    (DOC/record['file']).write_text(q)
    parts.append(f'\n\n<tp-javascript-interpreter-question id="ex-{num}" src="exercises/{stem}.md"></tp-javascript-interpreter-question>\n\n')
   else:
    parts.append(f'\n\n<strong id="ex-{num}" data-sicpjs-exercise title="Exercise {num}">Exercise {num}</strong>\n\n{prompt}\n\n')
    if solution_text:parts.append('<details>\n<summary>SICP proposed solution</summary>\n\n'+solution_text+'\n\n</details>\n\n')
   manifest['exercises'].append(record)
   continue
  if t=='FIGURE':
   caption=n.get('captionName','')+render(n.get('captionBody',[]),True,False)
   if n.get('src'):parts.append(f'\n\n:::: figure {{id="{esc(ident)}"}}\n![{clean(re.sub("<[^>]+>","",caption)).replace("[","(").replace("]",")")}](docs/images/{n["src"]})\n\n::: figcaption\n{caption}\n:::\n::::\n\n')
   else:parts.append(f'\n\n:::: figure {{id="{esc(ident)}"}}\n'+render(children,allow_live=False)+f'\n::: figcaption\n{caption}\n:::\n::::\n\n')
   continue
  if t in ('UL','OL','LI','TABLE','TR','TD','EPIGRAPH'):
   tag={'UL':'ul','OL':'ol','LI':'li','TABLE':'table','TR':'tr','TD':'td','EPIGRAPH':'blockquote'}[t]
   content=render(children,True,False)
   parts.append(f'<{tag}>{content}</{tag}>' if inline or t in ('LI','TD','TR') else f'\n\n<{tag}>{content}</{tag}>\n\n');continue
  if t=='REFERENCE':parts.append('\n\n'+render(children,True,False).strip()+'\n\n');continue
  if t=='BR':parts.append('<br>');continue
  if t is None:parts.append(render(children,inline,allow_live));continue
  manifest['unhandled'][t]=manifest['unhandled'].get(t,0)+1;parts.append(render(children,inline,allow_live) or body)
 return ''.join(parts)

for page in pages:
 ctx=page;title=clean(page['nodes'][0]['body']);title=re.sub(r'^'+re.escape(page['id'])+r'\s*','',title);level=len(page['id'].split('.'))
 manifest['pages'].append({'id':page['id'],'title':title,'file':page['id']+'.md'})
 body=render(page['nodes']).strip();body=re.sub(r'\n{3,}','\n\n',body)
 if page['id']=='1.1.1':
  body=re.sub(r'(<span id="p2"></span>).*?(?=\n\n<span id="p3")',r'\1Enter a statement in the query field below an example and press Return to evaluate it. You can edit the source in the same interpreter and run the query again.',body,flags=re.S)
  body=body.replace('by clicking it, it will respond by displaying a JavaScript interpreter with the option to evaluate the statement by pressing a "Run" button. Click on the primitive expression statement, and see what happens!','press Return in the query field to display its value. Try the expression and observe the result!')

 header='---\nmath: latexmath\nsectionNumbering:\n  enabled: true\n  maxLevel: 3\n  start: '+json.dumps([int(x) for x in page['id'].split('.')])+'\n---\n\n'
 content=header+'#'*level+' '+title+'\n\n<tp-toc position="end" expand-all></tp-toc>\n\n'+body+'\n'
 (DOC/(page['id']+'.md')).write_text(content)
(DOC/'sidebar.md').write_text('- [Introduction](cover.md)\n'+''.join('  '*(len(p['id'].split('.'))-1)+f'- [{p["id"]} {p["title"]}]({p["file"]})\n' for p in manifest['pages'])+'- Appendices\n  - [References](references.md)\n  - [List of examples](examples.md)\n  - [List of exercises](exercises.md)\n')
(DOC/'navbar.md').write_text('- [TP Books](/){target=_top data-books-home}\n')
(DOC/'cover.md').write_text('''# SICP JavaScript

<tp-toc position="end" expand-all></tp-toc>

*Structure and Interpretation of Computer Programs — JavaScript edition*, adapted by Martin Henz and Tobias Wrigstad from the work of Harold Abelson, Gerald Jay Sussman and Julie Sussman.

This interactive TP Books edition contains the five chapters of the JavaScript edition. Open a section from the navigation menu, edit an example, then press Return in its query field to run it. Each example has its own JavaScript session. Each source contains the definitions needed to run its example.

Where the trace button is available, open it to follow intermediate values, function calls and changes to variables step by step. You can step over a call, step out of it, or start at the query.

Examples that require a special Source Academy runtime remain as reading code.

Interactive exercises provide an editable answer and a proposed solution. Submit runs their associated Mocha/Chai feedback file. Questions about reasoning and proofs retain their original form.

The text is distributed under CC BY-SA 4.0; the adapted example programs under GPLv3; the prerequisite definitions adapted from `sicp` under Apache-2.0. [Original edition and attribution](https://github.com/source-academy/sicp).
''')
ctx={'id':'references'};reference=ROOT/'source/generated/json_js/references.json'
(DOC/'references.md').write_text('# References\n\n'+render(json.loads(reference.read_text()),allow_live=False)+'\n')
(DOC/'examples.md').write_text('# List of examples\n\n'+''.join(f'- [{r["id"]}]({r["page"]}#example-{r["id"]}) — [{Path(r["source"]).name}]({r["source"]}) · <code>{esc(r["query"])}</code>\n' for r in manifest['examples'] if 'source'in r))
(DOC/'exercises.md').write_text('# List of exercises\n\n'+''.join(f'- [Exercise {r["number"]}]({r["page"]}#ex-{r["number"]})\n' for r in manifest['exercises']))

(ROOT/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
print({k:len(manifest[k]) for k in ['pages','examples','exercises']});print('Unhandled',manifest['unhandled'])
from presentation import apply_presentation
apply_presentation(ROOT, manifest)

from indexing import generate_index
generate_index(ROOT, manifest)

from tracer import apply_tracers
apply_tracers(ROOT, manifest)

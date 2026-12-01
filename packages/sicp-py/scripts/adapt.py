from code_notation import clean_code, code_block, clean_inline
from deduplicate_examples import deduplicate_examples
from reading_text import adapt_reading_text
from query_expression import query_expression
from local_definitions import localize, strip_loader
from patches import adapt, EXPECTED_ERRORS, STATIC, CHANGES
from pathlib import Path
import json,re,html,ast,base64,hashlib
ROOT=Path(__file__).resolve().parents[1];DOC=ROOT/'public/docs'
pages=sorted(json.loads((ROOT/'reports/content.json').read_text()),key=lambda p:[int(n) for n in p['id'].split('.')]); page_ids={p['id'] for p in pages}
old={r['number']:r for r in json.loads((ROOT.parent/'sicp/exercises.json').read_text())}
overrides=json.loads((ROOT/'scripts/overrides.json').read_text()) if (ROOT/'scripts/overrides.json').exists() else {}
manifest={'pages':[],'examples':[],'exercises':[],'unhandled':{},'duplicates':[]}
def esc(x):return html.escape(str(x),quote=True)
def clean(x):return re.sub(r'\s+',' ',x).strip()
def link(url):
 m=re.match(r'/sicpy/([^#]+)(.*)',url or '')
 if m:return (m[1]+'.md'+m[2]) if m[1] in page_ids or m[1]=='references' else 'https://sourceacademy.org'+url
 return url or ''
loader=''
def split_program(code):
 code=re.sub(r'^# SICPy[^\n]*\n','',code).strip()+'\n'
 tree=ast.parse(code);last=tree.body[-1] if tree.body else None;lines=code.splitlines()
 if isinstance(last,ast.Expr):
  query=query_expression(code,last);source='\n'.join(lines[:last.lineno-1]).rstrip()+'\n'
  return source,query
 if isinstance(last,(ast.Assign,ast.AnnAssign)):
  target=last.targets[0] if isinstance(last,ast.Assign) else last.target
  if isinstance(target,ast.Name):return code,target.id
 return code,None

def runnable_solution(code):
 # Preserve a fresh module-like lexical scope for every test invocation.
 code=re.sub(r'^# SICPy[^\n]*\n','',code).strip()+'\n';tree=ast.parse(code);lines=code.splitlines();last=tree.body[-1] if tree.body else None
 if isinstance(last,ast.Expr):
  expr=last.value
  if isinstance(expr,ast.Call) and isinstance(expr.func,ast.Name) and expr.func.id=='print' and len(expr.args)==1 and not expr.keywords:expr=expr.args[0]
  lines=lines[:last.lineno-1]+['return '+ast.unparse(expr)]
 elif isinstance(last,ast.Assign) and isinstance(last.targets[0],ast.Name):lines+=['return '+last.targets[0].id]
 else:raise ValueError('No callable demonstration in the supplied solution')
 # A module global becomes an enclosing local in the isolated scenario.
 assigned={n.id for n in ast.walk(tree) if isinstance(n,ast.Name) and isinstance(n.ctx,ast.Store)}
 for i,line in enumerate(lines):
  m=re.match(r'(\s*)global (.*)',line)
  if m and all(x.strip() in assigned for x in m[2].split(',')):lines[i]=m[1]+'nonlocal '+m[2]
 result=loader+'\ndef run_exercise():\n'+''.join('    '+l+'\n' if l else '\n' for l in lines)
 ast.parse(result);return result

def demonstration(source):
 tree=ast.parse(source)
 function=next(n for n in tree.body if isinstance(n,ast.FunctionDef) and n.name=='run_exercise')
 statements=[n for n in function.body if not isinstance(n,(ast.FunctionDef,ast.AsyncFunctionDef,ast.ClassDef))]
 imports=[n for n in tree.body if isinstance(n,(ast.Import,ast.ImportFrom)) and not(isinstance(n,ast.ImportFrom) and n.module=='sicp')]
 body='\n'.join(ast.unparse(n) for n in statements)
 return loader+'\n'+''.join(ast.unparse(n)+'\n' for n in imports)+'\n# Implement the requested functions above this demonstration.\ndef run_exercise():\n'+''.join('    '+line+'\n' for line in body.splitlines())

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
  if t in ('TEXT','SUBHEADING'):
   content=render(children,allow_live=allow_live).strip()
   if t=='TEXT' and ident:content='<span id="'+esc(ident)+'"></span>'+content
   parts.append(('\n\n'+('#### ' if t=='SUBHEADING' else '')+content+(f' {{#{ident}}}' if t=='SUBHEADING' and ident else '')+'\n\n') if not inline else content);continue
  if t in ('EM','B'):parts.append(f'<{"em" if t=="EM" else "strong"}>{render(children,True,False)}</{"em" if t=="EM" else "strong"}>');continue
  if t in ('PYTHONINLINE','META'):parts.append('<code>'+esc(body)+'</code>');continue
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
  if t=='DISPLAYFOOTNOTE':parts.append(f'\n\n::: tp-note {{ref="note-{ctx["id"]}-{n["count"]}"}}\n{render(children,allow_live=False).strip()}\n:::\n\n');continue
  if t=='SNIPPET':
   if ctx['id']=='1.1.1' and str(n.get('id'))=='1':continue  # The old no-output/print contrast is now one direct evaluation.
   code=n.get('body','').rstrip();record=None
   if allow_live and n.get('eval') and n.get('code'):
    key=f'{ctx["id"]}-{n["id"]}';filename=f'examples/example-{key}.py'
    try:
     source,query=split_program(clean_code(adapt(n['code'],key)))
     if query and key not in STATIC:
      (DOC/filename).write_text(localize(source,query) if source.strip() or localize('',query).strip() else '# Evaluate the expression in the query field.\n')
      record={'id':key,'page':ctx['id']+'.md','source':filename,'query':query,'original':n['code'],'expected':n.get('expected'),'status':'pending','expectedError':EXPECTED_ERRORS.get(key)};manifest['examples'].append(record)
     elif key in STATIC:manifest['examples'].append({'id':key,'page':ctx['id']+'.md','status':'static','reason':STATIC[key]})
    except (SyntaxError,ValueError) as error:
     manifest['examples'].append({'id':key,'page':ctx['id']+'.md','original':n['code'],'status':'source-error','error':str(error)})
   if record:parts.append(f'\n\n<tp-python id="example-{record["id"]}" mode="simple" filename="{Path(record["source"]).name}" src="{record["source"]}" query="{esc(record["query"])}"></tp-python>\n\n')
   elif code:
    language,display=code_block(code)
    parts.append('\n\n```'+language+'\n'+display+'\n```\n\n')
   if n.get('output') is not None:parts.append('\n\n```text\n'+n['output']+'\n```\n\n')
   continue
  if t=='EXERCISE':
   num=n['title'].split()[-1];stem='exercise-'+num.replace('.','-');programming=bool(old.get(num,{}).get('file'))
   prompt=render(children,allow_live=False).strip();solution_text=render(n.get('solution',[]),allow_live=False).strip();record={'number':num,'page':ctx['id']+'.md','programming':programming,'file':f'exercises/{stem}.md','status':'reading' if not programming else 'pending','origin':'SICPy proposed solution'}
   source=None
   if programming:
    prompt=exercise_links(prompt);solution_text=exercise_links(solution_text)
    if (ROOT/f'scripts/solutions/{stem}.py').exists():source=(ROOT/f'scripts/solutions/{stem}.py').read_text();record['origin']='TP proposed solution'
    else:
     candidates=snippets(n.get('solution',[]))
     if num in ('2.42','3.2'):candidates=list(reversed(candidates))
     for snippet in candidates:
      try:source=runnable_solution(snippet['code']);break
      except (SyntaxError,ValueError) as error:record['error']=str(error)
    if source:
     source=localize(clean_code(source))
     record['solution']=f'exercises/{stem}.solution.py';(DOC/record['solution']).write_text(source);record['status']='unverified'
     # Reference tests are generated only after independent native execution.
   manifest['exercises'].append(record)
   if '...' in prompt and any('??' in item.get('body','') for item in walk_nodes(children)):prompt+='\n\nReplace each `...` placeholder with the missing code.\n'
   if programming:prompt+='\n\nComplete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.\n'
   intro='Title\n: '+n['title']+'\n\nPrompt\n:\n'+''.join('    '+line+'\n' for line in prompt.splitlines())+'\n'
   if programming:
    scaffold=localize(demonstration(source)) if source else loader+'\ndef run_exercise():\n    raise NotImplementedError("Implement this exercise")\n'
    intro+='\nProgram\n:\n    ```python\n'+''.join('    '+line+'\n' for line in scaffold.splitlines())+'    ```\n\nQuery\n: `run_exercise()`\n'
    testpath=DOC/f'exercises/{stem}.test.py'
    if testpath.exists():
     record['test']=f'exercises/{stem}.test.py'
     intro+=f'\nFeedback\n: `{stem}.test.py`\n'
    if source:intro+=f'\nSolution\n:\n    **{record["origin"]}**\n\n    ```python\n    ::include{{{stem}.solution.py mode=raw}}\n    ```\n'
    elif solution_text:intro+='\nSolution\n:\n    **SICPy proposed solution**\n\n'+''.join('    '+line+'\n' for line in solution_text.splitlines())
    (DOC/record['file']).write_text('---\nmath: latexmath\n---\n\n'+intro)
    parts.append(f'\n\n<tp-python-interpreter-question id="ex-{num}" src="exercises/{stem}.md"></tp-python-interpreter-question>\n\n')
   else:
    parts.append(f'\n\n<strong id="ex-{num}" data-sicpy-exercise title="Exercise {num}">Exercise {num}</strong>\n\n{prompt}\n\n')
    if solution_text:parts.append(f'::: details\n:::: summary\nSICPy proposed solution\n::::\n{solution_text}\n:::\n\n')
   continue
  if t=='FIGURE':
   caption=n.get('captionName','')+render(n.get('captionBody',[]),True,False)
   if n.get('src'):parts.append(f'\n\n:::: figure {{id="{esc(ident)}"}}\n![{clean(re.sub("<[^>]+>","",caption)).replace("[","(").replace("]",")")}](docs/images/{n["src"]})\n\n::: figcaption\n{caption}\n:::\n::::\n\n')
   else:parts.append('\n\n'+render(children,allow_live=False)+'\n\n')
   continue
  if t in ('UL','OL','LI','TABLE','TR','TD','EPIGRAPH'):
   tag={'UL':'ul','OL':'ol','LI':'li','TABLE':'table','TR':'tr','TD':'td','EPIGRAPH':'blockquote'}[t]
   content=render(children,True,False)
   parts.append(f'<{tag}>{content}</{tag}>' if inline or t in ('LI','TD','TR') else f'\n\n<{tag}>{content}</{tag}>\n\n');continue
  if t=='REFERENCE':parts.append('\n\n'+render(children,True,False).strip()+'\n\n');continue
  if t=='BR':parts.append('<br>');continue
  if t is None:parts.append(render(children,inline,allow_live));continue
  manifest['unhandled'][t]=manifest['unhandled'].get(t,0)+1;parts.append(render(children,inline,allow_live) or body)
 return clean_inline(''.join(parts))

for page in pages:
 ctx=page;title=clean(page['nodes'][0]['body']);title=re.sub(r'^'+re.escape(page['id'])+r'\s*','',title);level=len(page['id'].split('.'))
 manifest['pages'].append({'id':page['id'],'title':title,'file':page['id']+'.md'})
 body=adapt_reading_text(page['id'],render(page['nodes']).strip());body=re.sub(r'\n{3,}','\n\n',body)
 body,aliases=deduplicate_examples(body,manifest['examples'],lambda name:(DOC/name).read_text())
 manifest['duplicates'].extend(aliases)
 header='---\nmath: latexmath\nsectionNumbering:\n  enabled: true\n  maxLevel: 3\n  start: '+json.dumps([int(x) for x in page['id'].split('.')])+'\n---\n\n'
 content=header+'#'*level+' '+title+'\n\n<tp-toc position="end" expand-all></tp-toc>\n\n'+body+'\n'
 (DOC/(page['id']+'.md')).write_text(content)
(DOC/'sidebar.md').write_text('- [Introduction](cover.md)\n'+''.join('  '*(len(p['id'].split('.'))-1)+f'- [{p["id"]} {p["title"]}]({p["file"]})\n' for p in manifest['pages'])+'- Appendices\n  - [References](references.md)\n  - [List of examples](examples.md)\n  - [List of exercises](exercises.md)\n')
(DOC/'navbar.md').write_text('- [TP Books](/){target=_top data-books-home}\n')
(DOC/'cover.md').write_text('''# SICPy

<tp-toc position="end" expand-all></tp-toc>

*Structure and Interpretation of Computer Programs — Python edition*, adapted by Martin Henz from the work of Harold Abelson, Gerald Jay Sussman and Julie Sussman.

This interactive TP Books edition contains the published sections of chapters 1–3. Open a section from the navigation menu, edit an example, then press Return in its query field to run it. Each example has its own Python session. Each source contains the definitions needed to run its example.

Selected examples offer a trace button. Open it to follow calls, variables and shared objects step by step. The trace uses the current code and query in a fresh session.

Programming exercises provide an editable answer and a proposed solution. Submit runs the associated unittest file when one is provided. Questions about reasoning and proofs retain their original form.

The text is distributed under CC BY-SA 4.0; the adapted example programs under GPLv3; the prerequisite definitions adapted from `sourceacademy-sicp` under Apache-2.0. [Original edition and attribution](https://github.com/source-academy/sicp).
''')
ctx={'id':'references'};reference=ROOT/'source/generated/json_py/references.json'
(DOC/'references.md').write_text('# References\n\n'+render(json.loads(reference.read_text()),allow_live=False)+'\n')
(DOC/'examples.md').write_text('# List of examples\n\n'+''.join(f'- [{r["id"]}]({r["page"]}#example-{r["id"]}) — [{Path(r["source"]).name}]({r["source"]}) · <code>{esc(r["query"])}</code>\n' for r in manifest['examples'] if 'source'in r))
(DOC/'exercises.md').write_text('# List of exercises\n\n'+''.join(f'- [Exercise {r["number"]}]({r["page"]}#ex-{r["number"]})\n' for r in manifest['exercises']))
(ROOT/'reports/adaptations.json').write_text(json.dumps(CHANGES,indent=2)+'\n')
(ROOT/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
print({k:len(manifest[k]) for k in ['pages','examples','exercises']});print('Unhandled',manifest['unhandled'])
from presentation import apply_presentation
apply_presentation(ROOT, manifest)
from indexing import generate_index
generate_index(ROOT, manifest)

from tracer import apply_tracers
apply_tracers(ROOT, manifest)

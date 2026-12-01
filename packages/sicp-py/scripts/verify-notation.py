"""Audit published notation, including included solutions and literal strings."""
import ast
import html
import io
import json
import re
import textwrap
import tokenize
from pathlib import Path
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parents[1]
DOC = ROOT / 'public/docs'
RAW = re.compile(r'\$[^$\n]+\$|\\[A-Za-z]+\b|\\[()\[\]]')
FENCE = re.compile(r'^[ \t]*```([^\n]*)\n(.*?)^[ \t]*```[ \t]*$', re.M | re.S)
TOUCHING = re.compile(r'</code><tp-math|</tp-math><code>|</code>\s*<tp-math value="_[^"]*"')
issues, text_blocks, includes, checked = [], [], [], []
counts = {'markdownFiles': 0, 'pythonFiles': 0, 'codeBlocks': 0, 'inlineCodeSpans': 0}

def outside_strings(code):
    lines = code.splitlines(keepends=True)
    offsets = [0]
    for line in lines: offsets.append(offsets[-1] + len(line))
    ranges = []
    try:
        for t in tokenize.generate_tokens(io.StringIO(code).readline):
            if t.type == tokenize.STRING:
                ranges.append((offsets[t.start[0]-1]+t.start[1], offsets[t.end[0]-1]+t.end[1]))
    except (tokenize.TokenError, IndentationError): pass
    for start, end in reversed(ranges): code = code[:start] + ' ' * (end-start) + code[end:]
    return code

def check_code(path, line, code, language):
    code = textwrap.dedent(code)
    if RAW.search(outside_strings(code)):
        issues.append({'file':path,'line':line,'reason':'raw LaTeX in code'})
    if language == 'python':
        try: ast.parse(code)
        except SyntaxError as e: issues.append({'file':path,'line':line,'reason':'invalid Python fence: '+e.msg})

for file in sorted(DOC.rglob('*.md')):
    counts['markdownFiles'] += 1
    name = str(file.relative_to(DOC))
    text = file.read_text()
    for match in FENCE.finditer(text):
        counts['codeBlocks'] += 1
        line = text[:match.start()].count('\n')+1
        code = textwrap.dedent(match[2]); language = match[1].strip()
        include = re.fullmatch(r'\s*::include\{([^\s}]+) mode=raw\}\s*',code)
        if include:
            target = (file.parent/include[1]).resolve()
            if not target.is_relative_to(DOC.resolve()) or not target.is_file():
                issues.append({'file':name,'line':line,'reason':'missing local include'})
                continue
            includes.append({'file':name,'source':str(target.relative_to(DOC.resolve()))})
            code=target.read_text()
        check_code(name,line,code,language)
        if language == 'text':text_blocks.append({'file':name,'line':line,'preview':code.strip()[:100]})
    without_fences=FENCE.sub('',text)
    for match in re.finditer(r'<code>([^<]*)</code>|(?<!`)`([^`\n]+)`(?!`)',without_fences):
        counts['inlineCodeSpans']+=1
        check_code(name,without_fences[:match.start()].count('\n')+1,html.unescape(match[1] or match[2] or ''),'inline')
    if TOUCHING.search(without_fences):issues.append({'file':name,'reason':'touching code and mathematical notation'})
    checked.append(name)
for file in sorted(DOC.rglob('*.py')):
    counts['pythonFiles']+=1
    check_code(str(file.relative_to(DOC)),1,file.read_text(),'python')
report={'checkedAt':datetime.now(timezone.utc).isoformat(),'counts':counts,'issues':issues,'rawIncludes':includes,'plainTextBlocks':text_blocks,'markdownFiles':checked,'scope':'Published Markdown, inline code, Python sources, feedback tests, and raw-included solutions. Actual mathematical formulas and string literal data are preserved.'}
(ROOT/'reports/notation-audit.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps({'counts':counts,'issues':issues},indent=2))
if issues:raise SystemExit(1)

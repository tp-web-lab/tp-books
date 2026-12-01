"""Readable Python notation for the TP edition; upstream snapshots stay intact."""
import ast
import html
import io
import re
import tokenize


def _plain_math(value):
    value = value.replace(r'\char`_', '_')
    value = re.sub(r'\\texttt\{([^{}]*)\}', r'\1', value)
    value = value.replace(r'\ldots', '...').replace(r'\cdots', '...')
    value = value.replace(r'\;', '').replace(r'\,', '')
    value = re.sub(r'_\{(\w+)\}', r'_\1', value)
    value = re.sub(r'([A-Za-z]+)_\{([^{}]+)\}', r'\1[\2]', value)
    return value


def clean_code(code):
    # A dollar sign in a Python string is data, not notation to rewrite.
    lines = code.splitlines(keepends=True)
    offsets = [0]
    for line in lines:
        offsets.append(offsets[-1] + len(line))
    strings = []
    try:
        for token in tokenize.generate_tokens(io.StringIO(code).readline):
            if token.type == tokenize.STRING:
                strings.append((offsets[token.start[0]-1]+token.start[1], offsets[token.end[0]-1]+token.end[1], token.string))
    except (tokenize.TokenError, IndentationError):
        pass  # Schematic snippets can be incomplete, but preceding strings stay protected.
    for index, (start, end, value) in reversed(list(enumerate(strings))):
        code = code[:start] + f'__TP_STRING_{index}__' + code[end:]
    code = code.replace(r'$e$$_1$ if $p$$_1$ else $e$$_2$ if $p$$_2$ $\cdots$ $e$$_n$ if $p$$_n$ else $final$-$alternative$-$expression$', '(\n    e_1 if p_1 else\n    e_2 if p_2 else\n    e_3 if p_3 else\n    final_alternative_expression\n)')
    code = re.sub(r'\$([^$]+)\$-\$(?=[^$]+\$)', r'$\1_', code)
    # Join any remaining hyphenated placeholder segments.
    while re.search(r'\$([^$]+)\$-\$([^$]+)\$', code):
        code = re.sub(r'\$([^$]+)\$-\$([^$]+)\$', r'$\1_\2$', code)
    angle = re.compile(r'\$\\langle\{\}\$(.*?)\$\\rangle\$')
    def missing(match):
        description = match[1].strip()
        if description == '??':
            return '...'
        prefix = code[code.rfind('\n', 0, match.start())+1:match.start()]
        return ('...  ' if prefix.strip() else '') + '# ' + description
    code = angle.sub(missing, code)
    code = re.sub(r'\$([^$]+)\$', lambda m: _plain_math(m[1]), code)
    # Source fragments may split a name and its subscript across math spans.
    code = re.sub(r'_\{(\w+)\}', r'_\1', code)
    code = code.replace('stmt_1 stmt_2 ...stmt_n', 'stmt_1\nstmt_2\n...\nstmt_n')
    for index, (_, _, value) in enumerate(strings):
        code = code.replace(f'__TP_STRING_{index}__', value)
    return code.lstrip('\n')


def code_block(code):
    cleaned = clean_code(code)
    try:
        ast.parse(cleaned)
        language = 'python'
    except SyntaxError:
        # Pseudocode, ellipsis patterns and data sequences are not executable Python.
        language = 'text'
    return language, cleaned


RUN = re.compile(r'(?:(?:<code>[^<]*</code>|<tp-math[^>]*>[^<]*</tp-math>)){2,}')

def clean_inline(text):
    for name in ('consequent-statements', 'alternative-statements', 'function-expression', 'argument-expressions'):
        text = text.replace('<code>'+name+'</code>', '<code>'+name.replace('-', '_')+'</code>')
    def replace(match):
        run = match[0]
        if '<code>' not in run or '<tp-math' not in run:
            return run
        values = re.findall(r'<tp-math value="([^"]*)"></tp-math>', run)
        if values and all(re.fullmatch(r'(?:[A-Za-z]\w*|_\{?\w+\}?)', value) for value in values):
            run = re.sub(r'<tp-math value="([^"]*)"></tp-math>', lambda m: _plain_math(m[1]), run)
            run = run.replace('<code>', '').replace('</code>', '')
            return '<code>' + re.sub(r'\s+', ' ', run) + '</code>'
        # Genuine mathematics next to a function name stays mathematics, with spacing.
        return run.replace('</code><tp-math', '</code> <tp-math').replace('</tp-math><code>', '</tp-math> <code>')
    return RUN.sub(replace, text)

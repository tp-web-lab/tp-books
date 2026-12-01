"""Reading instructions adapted to the interactive TP edition, not upstream edits."""
import re

def adapt_reading_text(page, text):
    text = add_python_notes(page, text)
    if page == '3.1.1':
        return text.replace('<code>new-value</code>', '<code>new_value</code>')
    if page == '1.1.6':
        return adapt_conditionals(text)
    if page != '1.1.1':
        return text
    example = re.search(r'<tp-python id="example-1\.1\.1-2"[^>]*></tp-python>', text).group()
    introduction = '''<span id="p2"></span>Each example provides an interpreter. Enter an expression in its query field and press Return to evaluate it. The interpreter displays the value directly.

<span id="p3"></span>One kind of statement you might type is an <em>expression</em>. One kind of primitive expression is a number. (More precisely, the expression that you type consists of the numerals that represent the number in base 10.) Evaluate <code>486</code> below:<tp-ref href="^note-1.1.1-1"></tp-ref>

<span id="example-1.1.1-1"></span>
'''+example+'''

The result is:

```text
486
```

'''
    text = re.sub(r'<span id="p2"></span>.*?(?=<span id="p4"></span>)', lambda _: introduction, text, flags=re.S)
    text = text.replace('For example, evaluate any of the following expression statements by clicking on it:', 'For example, evaluate any of the following expressions by pressing Return in its query field:')
    text = re.sub(r'<span id="p8"></span>.*?(?=\n\n::: tp-note)', '<span id="p8"></span>Even with complex expressions, the interpreter always operates in the same basic cycle: It reads an expression typed by the user, evaluates it, and displays its value. This mode of operation is called a <em>read-evaluate-print loop</em>.', text, flags=re.S)
    text = text.replace('Throughout this book, we distinguish between the input typed by the user and any text printed by the interpreter by showing the latter in slanted characters.', 'The query field contains the expression to evaluate. Its result appears in the interpreter output below.')
    return text


def adapt_conditionals(text):
    text = text.replace('$consequent$-$expression$ if $predicate$ else $alternative$-$expression$', 'consequent_expression if predicate else alternative_expression')
    text = text.replace(r'$e$$_1$ if $p$$_1$ else $e$$_2$ if $p$$_2$ $\cdots$ $e$$_n$ if $p$$_n$ else $final$-$alternative$-$expression$', '(\n    e_1 if p_1 else\n    e_2 if p_2 else\n    e_3 if p_3 else\n    final_alternative_expression\n)')
    text = text.replace('The general form of a case analysis is', 'With three clauses, this has the following form; the same pattern extends to further clauses:')
    text = text.replace('```python\n\n', '```python\n')
    text = text.replace('consequent_expression if predicate else alternative_expression\n```', 'consequent_expression if predicate else alternative_expression\n```\n\nThese names stand for expressions to replace; they are not predefined Python variables.')
    for name in ('consequent', 'alternative'):
        text = text.replace(f'<code>{name}-expression</code>', f'<code>{name}_expression</code>')
    text = re.sub(r'<code>(p|expression)</code><tp-math value="_(\d+)"></tp-math>', lambda m: f'<code>{m[1]}_{m[2]}</code>', text)
    text = re.sub(r'<tp-math value="([ep])_i"></tp-math>', lambda m: f'<code>{m[1]}_i</code>', text)
    text = text.replace('corresponding consequent expression <code>e</code>', 'corresponding consequent expression <code>e_i</code>')
    text = text.replace("If none of the <code>p</code>'s is found to be true", 'If none of the predicates is found to be true')
    text = text.replace('<tp-math value="\\cdots"></tp-math><code>if</code><tp-math value="\\cdots"></tp-math><code>else</code><tp-math value="\\cdots"></tp-math>', '<code>consequent_expression if predicate else alternative_expression</code>')
    # Keep each logical form in a single code span, with normal word spacing.
    text = text.replace('</code><code>', ' ')
    return text


# Short TP explanations complement the preserved Source Academy text. Their
# provenance is recorded in the collection audit, not mixed into the lesson.
PYTHON_NOTES = {
    '1.1.2': ('<span id="p3"></span>', """<span id="python-semicolon"></span>**Python statement separators.** A semicolon can separate simple statements on the same line: `size = 2; factor = 5` performs the two assignments in order. Python does not require a semicolon at the end of a line. Writing each statement on its own line is usually clearer, especially when learning.

"""),
    '1.2.1': ('<strong id="ex-1.9"', """<span id="python-break"></span>**Python loop control.** A `while condition:` loop repeats its indented body while the condition is true. Inside a `while` or `for` loop, `break` exits the innermost loop immediately; execution continues after that loop.

<span id="python-continue"></span>`continue` skips the rest of the current iteration. A `while` loop then tests its condition again; a `for` loop advances to its next item. In a `while` loop, make sure any necessary update to the loop's state happens before `continue`, or the loop may repeat forever.

"""),
    '2.2.1': ('<span id="p2"></span>', """<span id="python-indexed-sequences"></span>**Python lists and linked lists.** Python's built-in `list` provides an array-like, indexed sequence. With `items = [1, 2, 3]`, `items[0]` accesses the first element; `items[1] = 5` changes the second. Indices start at zero. The standard-library `array.array` is a separate type whose elements have a specified type.

The linked lists used in this book have a different interface: they consist of nested `pair` cells, followed through `tail` and terminated by `None`. A flat Python list is not a replacement for this linked-list abstraction, even when individual pairs are implemented using Python lists.

"""),
}

def add_python_notes(page, text):
    if page not in PYTHON_NOTES:
        return text
    marker, note = PYTHON_NOTES[page]
    if text.count(marker) != 1:
        raise ValueError('Missing or ambiguous Python-note insertion point: ' + page)
    return text.replace(marker, note + marker, 1)

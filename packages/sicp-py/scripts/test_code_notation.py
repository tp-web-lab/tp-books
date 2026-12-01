import ast
import unittest
from code_notation import clean_code, clean_inline, code_block

class CodeNotationTests(unittest.TestCase):
    def test_placeholders_and_hyphenated_names(self):
        self.assertEqual(clean_code('$function$-$expression$($argument$-$expressions$)'), 'function_expression(argument_expressions)')
        self.assertEqual(clean_code('llist($a$$_{1}$, $a$$_{2}$)'), 'llist(a_1, a_2)')

    def test_missing_expressions_stay_unsolved(self):
        code = clean_code(r'return pair($\langle{}$??$\rangle$, $\langle{}$??$\rangle$)')
        self.assertEqual(code, 'return pair(..., ...)')
        ast.parse(code)

    def test_comments_do_not_change_execution(self):
        code = 's0 = stream_ref(s, 0)  # $S_{n-1}$'
        self.assertEqual(ast.dump(ast.parse(code)), ast.dump(ast.parse(clean_code(code))))
        self.assertNotIn('$', clean_code(code))
        self.assertEqual(clean_code(r'# $\texttt{x > head(set)}$'), '# x > head(set)')

    def test_literal_strings_are_not_rewritten(self):
        code = r'print("$name$ and $\frac{1}{2}$")'
        self.assertEqual(clean_code(code),code)
        self.assertEqual(clean_code("text = '''$name$'''\n# $name$"),"text = '''$name$'''\n# name")

    def test_pseudocode_and_data_are_labelled_text(self):
        self.assertEqual(code_block(r'def sqrt(x): return the y $\texttt{with}$ y >= 0')[0], 'text')
        self.assertEqual(code_block(r'$\ldots$ 1 2 3 $\ldots$'), ('text', '... 1 2 3 ...'))

    def test_call_and_subscript_become_one_code_span(self):
        self.assertEqual(clean_inline('<code>make_rat(</code><tp-math value="n"></tp-math><code>, </code><tp-math value="d"></tp-math><code>)</code>'),'<code>make_rat(n, d)</code>')
        self.assertEqual(clean_inline('<code>stmt</code><tp-math value="_{n}"></tp-math>'), '<code>stmt_n</code>')

    def test_actual_mathematics_stays_mathematics(self):
        self.assertEqual(clean_inline('<code>f</code><tp-math value="O(n)"></tp-math>'), '<code>f</code> <tp-math value="O(n)"></tp-math>')

    def test_previous_conditional_fix_is_preserved(self):
        code = r'$e$$_1$ if $p$$_1$ else $e$$_2$ if $p$$_2$ $\cdots$ $e$$_n$ if $p$$_n$ else $final$-$alternative$-$expression$'
        self.assertEqual(clean_code(repr(code)), repr(code))
        language, result = code_block(code)
        self.assertEqual(language,'python')
        self.assertIn('e_3 if p_3 else',result)
        ast.parse(result)

if __name__ == '__main__': unittest.main()

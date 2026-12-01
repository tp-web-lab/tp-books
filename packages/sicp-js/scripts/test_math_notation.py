import unittest
from math_notation import fragments, render_pseudocode
class MathNotationTests(unittest.TestCase):
 def test_escaped_dollar_inside_formula(self):
  code=r'rule(meeting_time($\texttt{\$}$person, $\texttt{\$}$day_and_time),'
  self.assertEqual([v for math,v in fragments(code) if math],[r'\texttt{\$}',r'\texttt{\$}'])
 def test_adjacent_math_fragments(self):
  self.assertEqual(list(fragments('$p$$_1$')),[(True,'p'),(True,'_1')])
 def test_html_escaped_once(self):
  result=render_pseudocode(r'$\texttt{x < y \&\& y > z}$')
  self.assertIn('x &lt; y \\&amp;\\&amp; y &gt; z',result)
  self.assertNotIn('&amp;lt;',result)
 def test_even_backslashes_allow_closing_delimiter(self):
  self.assertEqual(list(fragments('$a\\\\$')),[(True,'a\\\\')])
 def test_unclosed_delimiter_is_not_a_formula(self):
  self.assertEqual(list(fragments('price $x')),[(False,'price '),(False,'$x')])
if __name__=='__main__':unittest.main()

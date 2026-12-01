import html
import unittest
from presentation import inline_query

class ExampleListTests(unittest.TestCase):
 def test_multiline_query_does_not_break_list_item(self):
  query="3 * 2 * (3 - 5 + 4) \n+ \n27 / 6 * 10"
  rendered=inline_query(query)
  self.assertNotIn("\n",rendered)
  self.assertEqual(html.unescape(rendered),query)
 def test_markdown_operators_stay_literal(self):
  query='deriv(list("*", list("*", "x", "y")), "x")'
  rendered=inline_query(query)
  self.assertNotIn("*",rendered)
  self.assertEqual(html.unescape(rendered),query)
 def test_escaping_preserves_strings_and_template_literals(self):
  query='`<tag>${value_name} & [x]`'
  self.assertEqual(html.unescape(inline_query(query)),query)

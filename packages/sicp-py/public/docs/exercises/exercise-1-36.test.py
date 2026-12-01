import contextlib
import io
import math
import unittest
from program import run_exercise

EXPECTED = 4.555532270803653
STDOUT = '2.0\n9.965784284662087\n3.004472209841214\n6.279195757507157\n3.759850702401539\n5.215843784925895\n4.182207192401397\n4.8277650983445906\n4.387593384662677\n4.671250085763899\n4.481403616895052\n4.6053657460929\n4.5230849678718865\n4.577114682047341\n4.541382480151454\n4.564903245230833\n4.549372679303342\n4.559606491913287\n4.552853875788271\n4.557305529748263\n4.554369064436181\n4.556305311532999\n4.555028263573554\n4.555870396702851\n4.555315001192079\n4.5556812635433275\n4.555439715736846\n4.555599009998291\n4.555493957531389\n4.555563237292884\n4.555517548417651\n4.555547679306398\n4.555527808516254\n4.555540912917957\n'
TIMED = False

def normalize(text):
    lines = text.strip().splitlines()
    if TIMED:
        lines = [line for i, line in enumerate(lines) if not (i and lines[i - 1].strip() == '***')]
    return '\n'.join(lines)

class ExerciseTests(unittest.TestCase):
    def check_value(self, actual, expected):
        if isinstance(expected, float):
            self.assertIsInstance(actual, (int, float))
            self.assertTrue(math.isclose(actual, expected, rel_tol=1e-8, abs_tol=1e-8), (actual, expected))
        elif isinstance(expected, (list, tuple)):
            self.assertIsInstance(actual, type(expected))
            self.assertEqual(len(actual), len(expected))
            for left, right in zip(actual, expected): self.check_value(left, right)
        else:
            self.assertEqual(actual, expected)

    def test_demonstration_result(self):
        with contextlib.redirect_stdout(io.StringIO()): value = run_exercise()
        self.check_value(value, EXPECTED)

    def test_demonstration_output(self):
        buffer = io.StringIO()
        with contextlib.redirect_stdout(buffer): run_exercise()
        self.assertEqual(normalize(buffer.getvalue()), normalize(STDOUT))

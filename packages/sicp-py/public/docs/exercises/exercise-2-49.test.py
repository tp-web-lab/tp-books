import contextlib
import io
import math
import unittest
from program import run_exercise

EXPECTED = [[((0, 0), (1, 0)), ((1, 0), (1, 1)), ((1, 1), (0, 1)), ((0, 1), (0, 0))], [((0, 0), (1, 1)), ((0, 1), (1, 0))], [((0.5, 0.0), (1.0, 0.5)), ((1.0, 0.5), (0.5, 1.0)), ((0.5, 1.0), (0.0, 0.5)), ((0.0, 0.5), (0.5, 0.0))], [((0.0, 0.65), (0.15, 0.4)), ((0.15, 0.4), (0.3, 0.6)), ((0.3, 0.6), (0.4, 0.6)), ((0.4, 0.6), (0.35, 0.85)), ((0.35, 0.85), (0.4, 1.0)), ((0.6, 1.0), (0.65, 0.85)), ((0.65, 0.85), (0.6, 0.6)), ((0.6, 0.6), (0.75, 0.6)), ((0.75, 0.6), (1.0, 0.35)), ((1.0, 0.15), (0.6, 0.4)), ((0.6, 0.4), (0.75, 0.0)), ((0.6, 0.0), (0.5, 0.3)), ((0.5, 0.3), (0.4, 0.0)), ((0.25, 0.0), (0.4, 0.45)), ((0.4, 0.45), (0.3, 0.5)), ((0.3, 0.5), (0.15, 0.25)), ((0.15, 0.25), (0.0, 0.45))]]
STDOUT = ''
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

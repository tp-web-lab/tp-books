import contextlib
import io
import math
import unittest
from program import run_exercise

EXPECTED = [1, [2, [3, [4, [5, [6, [8, [9, [10, [12, [15, [16, [18, [20, [24, [25, [27, [30, [32, [36, [40, [45, [48, [50, [54, [60, [64, [72, [75, [80, [81, [90, [96, [100, [108, [120, [125, [128, [135, [144, [150, [160, [162, [180, [192, [200, [216, [225, [240, [243, None]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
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

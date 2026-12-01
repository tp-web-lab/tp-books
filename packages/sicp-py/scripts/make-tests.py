"""Freeze reference-run observations as regression tests, not universal grading.
Oracle records are retained for review; never derived from the student's answer.
"""
import json,ast,hashlib
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1];DOC=ROOT/'public/docs'
m=json.loads((ROOT/'manifest.json').read_text());records={(r['kind'],r['id']):r for r in json.loads((ROOT/'reports/native.json').read_text())};oracles=[]
for e in m['exercises']:
 if not e.get('solution'):continue
 r=records.get(('exercise',e['number']))
 if not r or not r['passed'] or not r['literal']:continue
 if hashlib.sha256((DOC/e['solution']).read_bytes()).hexdigest()!=r['sourceHash']:continue
 expected=ast.literal_eval(r['value']);stdout=r['stdout'];timed=e['number'] in ('1.22','1.23','1.24')
 # Independent known count for the complete eight-queens demonstration.
 if e['number']=='2.42':assert expected==92
 stem='exercise-'+e['number'].replace('.','-');oracles.append(dict(number=e['number'],value=r['value'],stdout=stdout,sourceHash=r['sourceHash'],origin='CPython reference solution; eight-queens count also checked independently' if e['number']=='2.42' else 'CPython reference solution'))
 source=r"""import contextlib
import io
import math
import unittest
from program import run_exercise

EXPECTED = %r
STDOUT = %r
TIMED = %r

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
""" % (expected,stdout,timed)
 if e['number']=='2.42':source+='''
    def test_small_board_counts(self):
        from program import count_solutions
        for size, expected in ((0, 1), (1, 1), (2, 0), (3, 0), (4, 2), (5, 10)):
            with self.subTest(size=size): self.assertEqual(count_solutions(size), expected)
'''
 (DOC/f'exercises/{stem}.test.py').write_text(source)
(ROOT/'reports/test-oracles.json').write_text(json.dumps(oracles,indent=2)+'\n')
print('Created',len(oracles),'unittest feedback files')

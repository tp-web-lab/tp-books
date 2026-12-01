"""Reviewed adaptations; never modify the preserved upstream snapshot."""
import ast, re
from pathlib import Path
EXPECTED_ERRORS = {
 "1.3.2-14": "RecursionError", # Eagerly evaluated half_exp before the base case.
 "1.3.3-9": "RecursionError",  # Undamped fixed point oscillates, as explained in the text.
 "3.3.5-5": "contradiction",   # Deliberately inconsistent constraint.
}
STATIC = {"3.4.2-"+str(i): "The browser runtime has no native Python threads; this concurrency example remains source code." for i in (1,2,3,9,12)}
CHANGES = []
def replace_function(code, name, replacement):
 tree=ast.parse(code); lines=code.splitlines()
 for node in reversed(tree.body):
  if isinstance(node,ast.FunctionDef) and node.name==name:lines[node.lineno-1:node.end_lineno]=replacement.strip().splitlines()
 return "\n".join(lines)+"\n"
def adapt(code, key):
 changes=[]
 if "from 'rune'" in code:
  code=re.sub(r"import \{[^}]+\} from 'rune';",Path(__file__).with_name('painters.py').read_text(),code)
  changes.append("Replace upstream JavaScript Rune imports with local Python SVG painter combinators; verify SVG output in the browser.")
 if re.search(r"(?m)^([a-zA-Z_]\w*) =\n",code):
  code=re.sub(r"(?m)^([a-zA-Z_]\w*) =\n", r"\1 = \\\n",code)
  changes.append("Continue a painter assignment across its newline.")
 if "return lambda frame: \n" in code:
  code=code.replace("return lambda frame: \n", "return lambda frame: \\\n")
  changes.append("Continue the painter lambda expression across the newline (missing continuation in upstream Python source).")
 if key=="1.3.1-14":
  code=replace_function(code,"sum", """def sum(term, a, next, b):
    total = 0
    while a <= b:
        total += term(a)
        a = next(a)
    return total""");changes.append("Iterative summation avoids an unbounded Python call stack; same integration interval and step.")
 if key in ("3.1.2-2","3.1.2-3"):
  code=replace_function(code,"monte_carlo", """def monte_carlo(trials, experiment):
    passed = 0
    for _ in range(trials):
        if experiment():
            passed += 1
    return passed / trials""");changes.append("Iterative Monte Carlo trial loop, preserving all 10000 trials.")
 if key=="3.1.2-3":
  code=replace_function(code,"random_gcd_test", """def random_gcd_test(trials, initial_x):
    passed, x = 0, initial_x
    for _ in range(trials):
        x1 = rand_update(x)
        x = rand_update(x1)
        if gcd(x1, x) == 1:
            passed += 1
    return passed / trials""");changes.append("Iterative state-passing Monte Carlo loop, retaining the original generator.")
 if key.startswith("2.5.3-"):
  code="def make_term(order, coeff): return llist(order, coeff)\n"+code;changes.append("Expose the term constructor used by the demonstration outside the polynomial package.")
 if key in ("3.5.3-20","3.5.4-3","3.5.4-4","3.5.4-5"):
  code=replace_function(code,"stream_ref", """def stream_ref(s, n):
    for _ in range(n):
        s = stream_tail(s)
    return head(s)""");changes.append("Iterative stream traversal; delayed stream construction is unchanged.")
 if key=="3.5.5-6":
  code=code.replace("pair(40, None)","pair(40, lambda: None)");changes.append("The last stream tail is a thunk, as required by stream_tail.")
 if key=="3.4.2-11":
  code=code.replace("def serialized_f():", "def serialized_f(*args, **kwargs):").replace("val = f()", "val = f(*args, **kwargs)")
  code="def test_and_set(cell):\n    previous = head(cell)\n    set_head(cell, True)\n    return previous\n\n"+code
  changes.append("Forward serializer arguments and provide the missing single-threaded test_and_set primitive; this example does not start concurrent tasks.")
 if changes:CHANGES.append({"id":key,"changes":changes})
 return code

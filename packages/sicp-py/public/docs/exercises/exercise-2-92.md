---
math: latexmath
---

Title
: Exercise 2.92

Prompt
:
    By imposing an ordering on variables, extend the polynomial package so that addition and multiplication of polynomials works for polynomials in different variables. (This is not easy!)
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    from fractions import Fraction
    from math import gcd, lcm
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        x = Polynomial('x', {1: 1})
        y = Polynomial('y', {1: 1})
        return [snapshot(add(x, y)), snapshot(mul(add(x, y), sub(x, y))), snapshot(sub(mul(x, y), mul(y, x)))]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-92.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-92.solution.py mode=raw}
    ```

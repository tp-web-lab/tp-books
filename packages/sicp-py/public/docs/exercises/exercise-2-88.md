---
math: latexmath
---

Title
: Exercise 2.88

Prompt
:
    Extend the polynomial system to include subtraction of polynomials. (Hint: You may find it helpful to define a generic negation operation.)
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    from fractions import Fraction
    from math import gcd, lcm
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        a = Polynomial('x', {2: 3, 1: 2, 0: 1})
        b = Polynomial('x', {2: 3, 0: 4})
        return [snapshot(sub(a, b)), snapshot(sub(b, a)), snapshot(sub(a, a))]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-88.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-88.solution.py mode=raw}
    ```

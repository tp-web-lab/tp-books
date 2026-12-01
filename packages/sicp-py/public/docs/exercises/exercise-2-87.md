---
math: latexmath
---

Title
: Exercise 2.87

Prompt
:
    Install <code>is_equal_to_zero</code> for polynomials in the generic arithmetic package. This will allow <code>adjoin_term</code> to work for polynomials with coefficients that are themselves polynomials.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    from fractions import Fraction
    from math import gcd, lcm
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        zero = Polynomial('y', {})
        nonzero = Polynomial('y', {1: 1})
        return [is_zero(Polynomial('x', {3: zero, 0: 0})), is_zero(Polynomial('x', {3: nonzero})), is_zero(sub(nonzero, nonzero))]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-87.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-87.solution.py mode=raw}
    ```

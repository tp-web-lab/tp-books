---
math: latexmath
---

Title
: Exercise 2.93

Prompt
:
    Modify the rational-arithmetic package to use generic operations, but change <code>make_rat</code> so that it does not attempt to reduce fractions to lowest terms. Test your system by calling <code>make_rational</code> on two polynomials to produce a rational function 
    
    ```python
    p1 = make_polynomial('x', llist(make_term(2, 1), make_term(0, 1)))
    p2 = make_polynomial('x', llist(make_term(3, 1), make_term(0, 1)))
    rf = make_rational(p2, p1)
    ```
    
     Now add <code>rf</code> to itself, using <code>add</code>. You will observe that this addition function does not reduce fractions to lowest terms.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    from fractions import Fraction
    from math import gcd, lcm
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        p1 = Polynomial('x', {2: 1, 0: 1})
        p2 = Polynomial('x', {3: 1, 0: 1})
        rf = Rational(p2, p1)
        return rf.add(rf).snapshot()
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-93.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-93.solution.py mode=raw}
    ```

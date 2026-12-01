---
math: latexmath
---

Title
: Exercise 2.94

Prompt
:
    Using <code>div_terms</code>, implement the function<code>remainder_terms</code> and use this to define <code>gcd_terms</code> as above. Now write a function<code>gcd_poly</code> that computes the polynomial GCD of two polys. (The function should signal an error if the two polys are not in the same variable.) Install in the system a generic operation <code>greatest_common_divisor</code> that reduces to <code>gcd_poly</code> for polynomials and to ordinary <code>gcd</code> for ordinary numbers. As a test, try 
    
    ```python
    p1 = make_polynomial('x', llist(make_term(4, 1), make_term(3, -1),
                                    make_term(2, -2), make_term(1, 2)))
    p2 = make_polynomial('x', llist(make_term(3, 1), make_term(1, -1)))
    greatest_common_divisor(p1, p2)
    ```
    
     and check your result by hand.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    from fractions import Fraction
    from math import gcd, lcm
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        p1 = Polynomial('x', {4: 1, 3: -1, 2: -2, 1: 2})
        p2 = Polynomial('x', {3: 1, 1: -1})
        return [snapshot(greatest_common_divisor(p1, p2)), greatest_common_divisor(18, 24)]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-94.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-94.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 2.95

Prompt
:
    Define <tp-math value="P_{1}"></tp-math>, <tp-math value="P_{2}"></tp-math>, and <tp-math value="P_{3}"></tp-math> to be the polynomials 
    
    <table><tr><td><tp-math value="P_{1}"></tp-math>: </td><td><tp-math value="x^2 - 2x + 1"></tp-math></td></tr><tr><td><tp-math value="P_{2}"></tp-math>: </td><td><tp-math value="11x^2 + 7"></tp-math></td></tr><tr><td><tp-math value="P_{3}"></tp-math>: </td><td><tp-math value="13x + 5"></tp-math></td></tr></table>
    
     Now define <tp-math value="Q_1"></tp-math> to be the product of <tp-math value="P_1"></tp-math> and <tp-math value="P_2"></tp-math> and <tp-math value="Q_2"></tp-math> to be the product of <tp-math value="P_1"></tp-math> and <tp-math value="P_3"></tp-math>, and use <code>greatest_common_divisor</code> (exercise <a href="../2.5.3.md#ex-2.94">2.94</a>) to compute the GCD of <tp-math value="Q_1"></tp-math> and <tp-math value="Q_2"></tp-math>. Note that the answer is not the same as <tp-math value="P_1"></tp-math>. This example introduces noninteger operations into the computation, causing difficulties with the GCD algorithm.<tp-ref href="^note-2.5.3-8"></tp-ref> To understand what is happening, try tracing <code>gcd_terms</code> while computing the GCD or try performing the division by hand.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    from fractions import Fraction
    from math import gcd, lcm
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        p1 = Polynomial('x', {2: 1, 1: -2, 0: 1})
        p2 = Polynomial('x', {2: 11, 0: 7})
        p3 = Polynomial('x', {1: 13, 0: 5})
        return snapshot(gcd_poly(mul(p1, p2), mul(p1, p3)))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-95.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-95.solution.py mode=raw}
    ```

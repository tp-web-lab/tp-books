---
math: latexmath
---

Title
: Exercise 2.96

Prompt
:
    <ol><li> Implement the function<code>pseudoremainder_terms</code>, which is just like <code>remainder_terms</code> except that it multiplies the dividend by the integerizing factor described above before calling <code>div_terms</code>. Modify <code>gcd_terms</code> to use <code>pseudoremainder_terms</code>, and verify that <code>greatest_common_divisor</code> now produces an answer with integer coefficients on the example in exercise <a href="../2.5.3.md#ex-2.95">2.95</a>. </li><li> The GCD now has integer coefficients, but they are larger than those of <tp-math value="P_1"></tp-math>. Modify <code>gcd_terms</code> so that it removes common factors from the coefficients of the answer by dividing all the coefficients by their (integer) greatest common divisor. </li></ol>
    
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
        q1 = mul(p1, p2).terms
        q2 = mul(p1, p3).terms
        return [snapshot(Polynomial('x', pseudo_gcd(q1, q2))), snapshot(Polynomial('x', pseudoremainder_terms(q1, q2)))]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-96.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-96.solution.py mode=raw}
    ```

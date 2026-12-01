---
math: latexmath
---

Title
: Exercise 2.91

Prompt
:
    A univariate polynomial can be divided by another one to produce a polynomial quotient and a polynomial remainder. For example, <tp-math displaystyle value="
          \begin{array}{lll}
          \dfrac{x^5-1}{x^2 -1} &amp; = &amp; x^3 +x,\ \text{remainder }x-1
          \end{array}
          "></tp-math> Division can be performed via long division. That is, divide the highest-order term of the dividend by the highest-order term of the divisor. The result is the first term of the quotient. Next, multiply the result by the divisor, subtract that from the dividend, and produce the rest of the answer by recursively dividing the difference by the divisor. Stop when the order of the divisor exceeds the order of the dividend and declare the dividend to be the remainder. Also, if the dividend ever becomes zero, return zero as both quotient and remainder. We can design a <code>div_poly</code>function on the model of <code>add_poly</code> and <code>mul_poly</code>. The function checks to see if the two polys have the same variable. If so, <code>div_poly</code> strips off the variable and passes the problem to <code>div_terms</code>, which performs the division operation on term lists. The function <code>div_poly</code> finally reattaches the variable to the result supplied by <code>div_terms</code>. It is convenient to design <code>div_terms</code> to compute both the quotient and the remainder of a division. The function <code>div_terms</code> can take two term lists as arguments and return a linked list of the quotient term list and the remainder term list. Complete the following definition of <code>div_terms</code> by filling in the missing parts. Use this to implement <code>div_poly</code>, which takes two polys as arguments and returns a linked list of the quotient and remainder polys. 
    
    ```python
    def div_terms(L1, L2):
        if is_empty_termlist(L1):
            return llist(the_empty_termlist, the_empty_termlist)
        else:
            t1 = first_term(L1)
            t2 = first_term(L2)
            if order(t2) > order(t1):
                return llist(the_empty_termlist, L1)
            else:
                new_c = div(coeff(t1), coeff(t2))
                new_o = order(t1) - order(t2)
                rest_of_result = ...  # compute rest of result recursively
                # form and return complete result
    ```
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    from fractions import Fraction
    from math import gcd, lcm
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        q, r = div_terms({5: 1, 0: -1}, {2: 1, 0: -1})
        return [snapshot(Polynomial('x', q)), snapshot(Polynomial('x', r))]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-91.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-91.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 2.97

Prompt
:
    <ol><li> Implement this algorithm as a function<code>reduce_terms</code> that takes two term lists <code>n</code> and <code>d</code> as arguments and returns a linked list<code>nn</code>, <code>dd</code>, which are <code>n</code> and <code>d</code> reduced to lowest terms via the algorithm given above. Also write a function<code>reduce_poly</code>, analogous to <code>add_poly</code>, that checks to see if the two polys have the same variable. If so, <code>reduce_poly</code> strips off the variable and passes the problem to <code>reduce_terms</code>, then reattaches the variable to the two term lists supplied by <code>reduce_terms</code>. </li><li> Define a function analogous to <code>reduce_terms</code> that does what the original <code>make_rat</code> did for integers: 
    
    ```python
    def reduce_integers(n, d):
        g = gcd(n, d)
        return llist(n // g, d // g)
    ```
    
     and define <code>reduce</code> as a generic operation that calls <code>apply_generic</code> to dispatch either to <code>reduce_poly</code> (for <code>polynomial</code> arguments) or to <code>reduce_integers</code> (for <code>python_number</code> arguments). You can now easily make the rational-arithmetic package reduce fractions to lowest terms by having <code>make_rat</code> call <code>reduce</code> before combining the given numerator and denominator to form a rational number. The system now handles rational expressions in either integers or polynomials. To test your program, try the example at the beginning of this extended exercise: 
    
    ```python
    p1 = make_polynomial('x', llist(make_term(1, 1), make_term(0, 1)))
    p2 = make_polynomial('x', llist(make_term(3, 1), make_term(0, -1)))
    p3 = make_polynomial('x', llist(make_term(1, 1)))
    p4 = make_polynomial('x', llist(make_term(2, 1), make_term(0, -1)))
    
    rf1 = make_rational(p1, p2)
    rf2 = make_rational(p3, p4)
    
    add(rf1, rf2)
    ```
    
     See if you get the correct answer, correctly reduced to lowest terms. </li></ol>
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    from fractions import Fraction
    from math import gcd, lcm
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        p1 = Polynomial('x', {1: 1, 0: 1})
        p2 = Polynomial('x', {3: 1, 0: -1})
        p3 = Polynomial('x', {1: 1})
        p4 = Polynomial('x', {2: 1, 0: -1})
        r1 = Rational(p1, p2, True)
        r2 = Rational(p3, p4, True)
        return [r1.add(r2, True).snapshot(), reduce_integers(6, -9)]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-97.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-97.solution.py mode=raw}
    ```

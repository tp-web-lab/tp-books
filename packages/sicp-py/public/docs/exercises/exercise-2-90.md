---
math: latexmath
---

Title
: Exercise 2.90

Prompt
:
    Suppose we want to have a polynomial system that is efficient for both sparse and dense polynomials. One way to do this is to allow both kinds of term-list representations in our system. The situation is analogous to the complex-number example of section <a href="../2.4.md">2.4</a>, where we allowed both rectangular and polar representations. To do this we must distinguish different types of term lists and make the operations on term lists generic. Redesign the polynomial system to implement this generalization. This is a major effort, not a local change.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    from fractions import Fraction
    from math import gcd, lcm
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        a = ('dense', [1, 0, 1])
        b = ('sparse', {1: 1, 0: -1})
        return [add_term_lists(a, b), mul_term_lists(a, b), mul_term_lists(b, a)]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-90.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-90.solution.py mode=raw}
    ```

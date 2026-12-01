---
math: latexmath
---

Title
: Exercise 2.89

Prompt
:
    Define functions that implement the term-list representation described above as appropriate for dense polynomials.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    from fractions import Fraction
    from math import gcd, lcm
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return [first_term([0, 3, 0, 1]), rest_terms([3, 0, 1]), adjoin_term((4, 2), [3, 0, 1])]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-89.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-89.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 2.80

Prompt
:
    Define a generic predicate <code>is_equal_to_zero</code> that tests if its argument is zero, and install it in the generic arithmetic package. This operation should work for ordinary numbers, rational numbers, and complex numbers.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    from fractions import Fraction
    from math import sin, cos, hypot, atan2
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return [is_equal_to_zero(x) for x in (0, 1, Fraction(0, 3), Fraction(1, 3), complex(0, 0), complex(0, 1))]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-80.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-80.solution.py mode=raw}
    ```

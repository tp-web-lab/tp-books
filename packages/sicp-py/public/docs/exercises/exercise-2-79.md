---
math: latexmath
---

Title
: Exercise 2.79

Prompt
:
    Define a generic equality predicate <code>is_equal</code> that tests the equality of two numbers, and install it in the generic arithmetic package. This operation should work for ordinary numbers, rational numbers, and complex numbers.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    from fractions import Fraction
    from math import sin, cos, hypot, atan2
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return [is_equal(2, 2), is_equal(Fraction(1, 2), Fraction(2, 4)), is_equal(complex(1, 2), complex(1, 2)), is_equal(complex(1, 2), complex(2, 1))]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-79.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-79.solution.py mode=raw}
    ```

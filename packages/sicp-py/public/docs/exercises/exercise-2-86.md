---
math: latexmath
---

Title
: Exercise 2.86

Prompt
:
    Suppose we want to handle complex numbers whose real parts, imaginary parts, magnitudes, and angles can be either ordinary numbers, rational numbers, or other numbers we might wish to add to the system. Describe and implement the changes to the system needed to accommodate this. You will have to define operations such as <code>sine</code> and <code>cosine</code> that are generic over ordinary numbers and rational numbers.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    from fractions import Fraction
    from math import sin, cos, sqrt, atan2
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        a = make_complex(Fraction(1, 2), Fraction(1, 3))
        b = make_complex(Fraction(1, 2), Fraction(-1, 3))
        return [snapshot(add_complex(a, b)), snapshot(mul_complex(a, b)), magnitude(a), snapshot(make_polar(Fraction(2), Fraction(0)))]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-86.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-86.solution.py mode=raw}
    ```

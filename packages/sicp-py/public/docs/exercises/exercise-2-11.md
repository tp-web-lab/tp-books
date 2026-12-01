---
math: latexmath
---

Title
: Exercise 2.11

Prompt
:
    In passing, Ben also cryptically comments: "By testing the signs of the endpoints of the intervals, it is possible to break <code>mul_interval</code> into nine cases, only one of which requires more than two multiplications." Rewrite this function using Ben's suggestion.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return print_interval(mul_interval(make_interval(1, 2), make_interval(3, 5)))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-11.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-11.solution.py mode=raw}
    ```

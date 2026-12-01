---
math: latexmath
---

Title
: Exercise 2.8

Prompt
:
    Using reasoning analogous to Alyssa's, describe how the difference of two intervals may be computed. Define a corresponding subtraction function, called <code>sub_interval</code>.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return print_interval(sub_interval(make_interval(0, 1), make_interval(0.6, 1.5)))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-8.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-8.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 2.10

Prompt
:
    Ben Bitdiddle, an expert systems programmer, looks over Alyssa's shoulder and comments that it is not clear what it means to divide by an interval that spans zero. Modify Alyssa's program to check for this condition and to signal an error if it occurs.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return print_interval(div_interval(make_interval(1, 2), make_interval(3, 5)))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-10.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-10.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 1.30

Prompt
:
    The <code>sum</code>function above generates a linear recursion. The function can be rewritten so that the sum is performed iteratively. Show how to do this by filling in the missing expressions in the following definition:
    
    ```python
    def sum(term, a, next, b):
        def iterate(a, result):
            return (...
                    if ...
                    else iterate(..., ...))
        return iterate(..., ...)
    ```
    
    Replace each `...` placeholder with the missing code.
    
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return sum_cubes(1, 10)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-30.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-1-30.solution.py mode=raw}
    ```

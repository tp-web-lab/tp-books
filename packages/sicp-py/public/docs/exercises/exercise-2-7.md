---
math: latexmath
---

Title
: Exercise 2.7

Prompt
:
    Alyssa's program is incomplete because she has not specified the implementation of the interval abstraction. Here is a definition of the interval constructor: 
    
    ```python
    def make_interval(x, y): return pair(x, y)
    ```
    
     Define selectors <code>upper_bound</code> and <code>lower_bound</code> to complete the implementation.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return [(lower_bound(make_interval(a, b)), upper_bound(make_interval(a, b))) for a, b in [(-3, 4), (0, 0), (2, 5)]]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-7.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-7.solution.py mode=raw}
    ```

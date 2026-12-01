---
math: latexmath
---

Title
: Exercise 2.35

Prompt
:
    Redefine <code>count_leaves</code> from section <a href="../2.2.2.md">2.2.2</a> as an accumulation: 
    
    ```python
    def count_leaves(t):
        return reduce(..., ..., map(..., ...))
    ```
    
    Replace each `...` placeholder with the missing code.
    
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Definitions used below.
    def pair(a, b):
        return [a, b]
    
    def llist(*args):
        result = None
        for x in reversed(args):
            result = pair(x, result)
        return result
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return count_leaves(pair(llist(1, 2), llist(3, 4)))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-35.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-35.solution.py mode=raw}
    ```

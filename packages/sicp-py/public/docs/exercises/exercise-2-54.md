---
math: latexmath
---

Title
: Exercise 2.54

Prompt
:
    Implement a function <code>equal</code> that behaves exactly like <code>==</code>, such that <code>equal</code> applies <code>==</code> only to numbers and strings.
    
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
        return llist('this', 'is', 'a', 'linked', 'list') == llist('this', 'is', 'a', 'linked', 'list')
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-54.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-54.solution.py mode=raw}
    ```

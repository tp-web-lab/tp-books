---
math: latexmath
---

Title
: Exercise 1.41

Prompt
:
    Define a function<code>double</code> that takes a function of one argument as argument and returns a function that applies the original function twice. For example, if <code>inc</code> is a function that adds 1 to its argument, then <code>double(inc)</code> should be a function that adds 2. What value is printed by 
    
    ```python
    print(double(double(double))(inc)(5))
    ```
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return double(double(double))(inc)(5)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-41.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-1-41.solution.py mode=raw}
    ```

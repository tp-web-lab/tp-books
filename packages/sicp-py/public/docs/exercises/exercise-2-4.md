---
math: latexmath
---

Title
: Exercise 2.4

Prompt
:
    Here is an alternative functional representation of pairs. For this representation, verify that <code>head(pair(x, y))</code> yields <code>x</code> for any objects <code>x</code> and <code>y</code>. 
    
    ```python
    def pair(x, y):
        return lambda m: m(x, y)
    def head(z):
        return z(lambda p, q: p)
    ```
    
     What is the corresponding definition of <code>tail</code>? (Hint: To verify that this works, make use of the substitution model of section <a href="../1.1.5.md">1.1.5</a>.)
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Definitions used below.
    def pair(a, b):
        return [a, b]
    
    def tail(p):
        return p[1]
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        x = pair(1, 2)
        return tail(x)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-4.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-4.solution.py mode=raw}
    ```

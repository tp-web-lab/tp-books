---
math: latexmath
---

Title
: Exercise 3.8

Prompt
:
    When we defined the evaluation model in section <a href="../1.1.3.md">1.1.3</a>, we said that the first step in evaluating an expression is to evaluate its subexpressions. But we never specified the order in which the subexpressions should be evaluated (e.g., left to right or right to left). When we introduce reassignment, the order in which the operands of an operator combination are evaluated can make a difference to the result. Define a simple function<code>f</code> such that evaluating <code>f(0) + f(1)</code> will return 0 if the operands of <code>+</code> are evaluated from left to right but will return 1 if the operands are evaluated from right to left.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        v = -0.5
        print(f(0) + f(1))
        return f(1) + f(0)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-8.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-3-8.solution.py mode=raw}
    ```

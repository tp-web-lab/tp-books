---
math: latexmath
---

Title
: Exercise 1.11

Prompt
:
    A function <tp-math value="f"></tp-math> is defined by the rules <tp-math value="f(n)=n"></tp-math> if <tp-math value="n &lt; 3"></tp-math> and <tp-math value="f(n)={f(n-1)}+2f(n-2)+3f(n-3)"></tp-math> if <tp-math value="n\ge 3"></tp-math>. Write a Python function that computes <tp-math value="f"></tp-math> by means of a recursive process. Write a function that computes <tp-math value="f"></tp-math> by means of an iterative process.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return f_iterative(5)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-11.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-1-11.solution.py mode=raw}
    ```

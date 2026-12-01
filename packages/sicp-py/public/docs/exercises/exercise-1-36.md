---
math: latexmath
---

Title
: Exercise 1.36

Prompt
:
    Modify <code>fixed_point</code> so that it prints the sequence of approximations it generates, using the built-in function <code>print</code> Then find a solution to <tp-math value="x^x = 1000"></tp-math> by finding a fixed point of <tp-math value="x \mapsto \log(1000)/\log(x)"></tp-math>. (Use the built-in function <code>math_log</code>, which computes natural logarithms.) Compare the number of steps this takes with and without average damping. (Note that you cannot start <code>fixed_point</code> with a guess of 1, as this would cause division by <tp-math value="\log(1)=0"></tp-math>.)
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Definitions used below.
    math_log = _math.log
    
    import math as _math
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        tolerance = 1e-05
        return fixed_point(lambda x: math_log(1000) / math_log(x), 2.0)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-36.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-1-36.solution.py mode=raw}
    ```

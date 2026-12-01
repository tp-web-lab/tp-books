---
math: latexmath
---

Title
: Exercise 3.60

Prompt
:
    With power series represented as streams of coefficients as in exercise <a href="../3.5.2.md#ex-3.59">3.59</a>, adding series is implemented by <code>add_streams</code>. Complete the definition of the following function for multiplying series: 
    
    ```python
    def mul_series(s1, s2):
        return pair(..., lambda: add_streams(..., ...))
    ```
    
     You can test your function by verifying that <tp-math value="sin^2 x + cos^2 x = 1"></tp-math>, using the series from exercise <a href="../3.5.2.md#ex-3.59">3.59</a>.
    
    Replace each `...` placeholder with the missing code.
    
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        s, c = (trig_series('sin'), trig_series('cos'))
        return floats(add_streams(mul_series(s, s), mul_series(c, c)), 10)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-60.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-60.solution.py mode=raw}
    ```

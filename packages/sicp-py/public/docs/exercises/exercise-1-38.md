---
math: latexmath
---

Title
: Exercise 1.38

Prompt
:
    In 1737, the Swiss mathematician Leonhard Euler published a memoir <em>De Fractionibus Continuis</em>, which included a continued fraction expansion for <tp-math value="e-2"></tp-math>, where <tp-math value="e"></tp-math> is the base of the natural logarithms. In this fraction, the <tp-math value="N_i"></tp-math> are all 1, and the <tp-math value="D_i"></tp-math> are successively 1, 2, 1, 1, 4, 1, 1, 6, 1, 1, 8, …. Write a program that uses your <code>cont_frac</code> function from exercise <a href="../1.3.3.md#ex-1.37">1.37</a> to approximate <tp-math value="e"></tp-math>, based on Euler's expansion.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return 2 + cont_frac(lambda i: 1, lambda i: 2 * (i + 1) / 3 if (i + 1) % 3 < 1 else 1, 20)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-38.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-1-38.solution.py mode=raw}
    ```

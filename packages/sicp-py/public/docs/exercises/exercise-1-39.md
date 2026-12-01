---
math: latexmath
---

Title
: Exercise 1.39

Prompt
:
    A continued fraction representation of the tangent function was published in 1770 by the German mathematician J.H. Lambert: <tp-math displaystyle value="
          \begin{array}{lll}
          \tan x &amp; = &amp; {\dfrac{x}{1-
          \dfrac{x^2}{3-
          \dfrac{x^2}{5-
          \dfrac{x^2}{ \ddots }}}}}
          \end{array}
          "></tp-math> where <tp-math value="x"></tp-math> is in radians. Define a function <code>tan_cf(x, k)</code> that computes an approximation to the tangent function based on Lambert's formula. As in exercise <a href="../1.3.3.md#ex-1.37">1.37</a>, <code>k</code> specifies the number of terms to compute.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Definitions used below.
    math_pi = _math.pi
    
    import math as _math
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return tan_cf(math_pi, 14)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-39.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-1-39.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 1.8

Prompt
:
    Newton's method for cube roots is based on the fact that if <tp-math value="y"></tp-math> is an approximation to the cube root of <tp-math value="x"></tp-math>, then a better approximation is given by the value <tp-math displaystyle value="
          \begin{array}{lll}
          \dfrac{x/y^{2}+2y} {3}
          \end{array}
          "></tp-math> Use this formula to implement a cube-root function analogous to the square-root function. (In section <a href="../1.3.4.md">1.3.4</a> we will see how to implement Newton's method in general as an abstraction of these square-root and cube-root functions.)
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return cube_root(3, 27)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-8.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-1-8.solution.py mode=raw}
    ```

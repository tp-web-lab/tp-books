---
math: latexmath
---

Title
: Exercise 1.40

Prompt
:
    Define a function<code>cubic</code> that can be used together with the <code>newtons_method</code>function in expressions of the form 
    
    ```python
    newtons_method(cubic(a, b, c), 1)
    ```
    
     to approximate zeros of the cubic <tp-math value="x^3 +ax^2 +bx +c"></tp-math>.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        tolerance = 1e-05
        dx = 1e-05
        return newtons_method(cubic(1, -4, 0), 1)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-40.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-1-40.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 3.79

Prompt
:
    Generalize the <code>solve_2nd</code> function of exercise <a href="../3.5.4.md#ex-3.78">3.78</a> so that it can be used to solve general second-order differential equations <tp-math value="d^{2} y/dt^{2}=f(dy/dt,\, y)"></tp-math>.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return [take(solve_2nd(lambda dy, y: -y, 0.1, 1, 0), 6), take(solve_2nd(lambda dy, y: -y * y, 0.1, 1, 0), 6)]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-79.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-79.solution.py mode=raw}
    ```

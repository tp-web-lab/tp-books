---
math: latexmath
---

Title
: Exercise 1.2

Prompt
:
    Translate the following expression into Python <tp-math value="\begin{array}{l}
          \quad~~\dfrac{5+4+\left(2-\left(3-(6+\frac{4}{5})\right)\right)}{3 (6-2) (2-7)}
          \end{array}"></tp-math>
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return (5 + 4 + (2 - (3 - (6 + 4 / 5)))) / (3 * (6 - 2) * (2 - 7))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-2.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-1-2.solution.py mode=raw}
    ```

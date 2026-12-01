---
math: latexmath
---

Title
: Exercise 1.35

Prompt
:
    Show that the golden ratio <tp-math value="\phi"></tp-math> (section <a href="../1.2.2.md">1.2.2</a>) is a fixed point of the transformation <tp-math value="x \mapsto 1 + 1/x"></tp-math>, and use this fact to compute <tp-math value="\phi"></tp-math> by means of the <code>fixed_point</code> function.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        tolerance = 1e-05
        return fixed_point(lambda x: 1 + 1 / x, 1)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-35.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-1-35.solution.py mode=raw}
    ```

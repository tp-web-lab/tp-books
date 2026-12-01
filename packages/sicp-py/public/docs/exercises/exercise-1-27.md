---
math: latexmath
---

Title
: Exercise 1.27

Prompt
:
    Demonstrate that the Carmichael numbers listed in footnote <a href="../1.2.6.md#footnote-4">4</a> really do fool the Fermat test. That is, write a function that takes an integer <tp-math value="n"></tp-math> and tests whether <tp-math value="a^n"></tp-math> is congruent to <tp-math value="a"></tp-math> modulo <tp-math value="n"></tp-math> for every <tp-math value="a &lt; n"></tp-math>, and try your function on the given Carmichael numbers.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return carmichael(561)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-27.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-1-27.solution.py mode=raw}
    ```

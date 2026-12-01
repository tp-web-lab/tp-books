---
math: latexmath
---

Title
: Exercise 2.40

Prompt
:
    Write a function<code>unique_pairs</code> that, given an integer <tp-math value="n"></tp-math>, generates the sequence of pairs <tp-math value="(i, j)"></tp-math> with <tp-math value="1\leq j &lt; i\leq n"></tp-math>. Use <code>unique_pairs</code> to simplify the definition of <code>prime_sum_pairs</code> given above.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return prime_sum_pairs(6)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-40.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-40.solution.py mode=raw}
    ```

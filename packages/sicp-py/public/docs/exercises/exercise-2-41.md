---
math: latexmath
---

Title
: Exercise 2.41

Prompt
:
    Write a function to find all ordered triples of distinct positive integers <tp-math value="i"></tp-math>, <tp-math value="j"></tp-math>, and <tp-math value="k"></tp-math> less than or equal to a given integer <tp-math value="n"></tp-math> that sum to a given integer <tp-math value="s"></tp-math>.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return triples_that_sum_to(10, 6)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-41.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-41.solution.py mode=raw}
    ```

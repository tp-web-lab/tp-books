---
math: latexmath
---

Title
: Exercise 2.44

Prompt
:
    Define the function<code>up_split</code> used by <code>corner_split</code>. It is similar to <code>right_split</code>, except that it switches the roles of <code>below</code> and <code>beside</code>.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return [len(up_split(x_painter, n)(unit_frame)) for n in range(4)] + [up_split(x_painter, 1)(unit_frame)]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-44.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-44.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 2.62

Prompt
:
    Give a <tp-math value="\Theta(n)"></tp-math> implementation of <code>union_set</code> for sets represented as ordered linked lists.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return union_set(adjoin_set(10, adjoin_set(20, adjoin_set(30, None))), adjoin_set(10, adjoin_set(15, adjoin_set(20, None))))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-62.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-62.solution.py mode=raw}
    ```

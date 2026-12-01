---
math: latexmath
---

Title
: Exercise 2.61

Prompt
:
    Give an implementation of <code>adjoin_set</code> using the ordered representation. By analogy with <code>is_element_of_set</code> show how to take advantage of the ordering to produce a function that requires on the average about half as many steps as with the unordered representation.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return adjoin_set(10, adjoin_set(15, adjoin_set(20, None)))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-61.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-61.solution.py mode=raw}
    ```

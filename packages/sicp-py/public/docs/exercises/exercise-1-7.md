---
math: latexmath
---

Title
: Exercise 1.7

Prompt
:
    The <code>is_good_enough</code> test used in computing square roots will not be very effective for finding the square roots of very small numbers. Also, in real computers, arithmetic operations are almost always performed with limited precision. This makes our test inadequate for very large numbers. Explain these statements, with examples showing how the test fails for small and large numbers. An alternative strategy for implementing <code>is_good_enough</code> is to watch how <code>guess</code> changes from one iteration to the next and to stop when the change is a very small fraction of the guess. Design a square-root function that uses this kind of end test. Does this work better for small and large numbers?
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        relative_tolerance = 0.0001
        print(sqrt(0.0001))
        return sqrt(4000000000000)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-7.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-1-7.solution.py mode=raw}
    ```

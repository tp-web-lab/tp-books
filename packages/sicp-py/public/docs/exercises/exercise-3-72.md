---
math: latexmath
---

Title
: Exercise 3.72

Prompt
:
    In a similar way to exercise <a href="../3.5.3.md#ex-3.71">3.71</a> generate a stream of all numbers that can be written as the sum of two squares in three different ways (showing how they can be so written).
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        weight = lambda p: p[0] ** 2 + p[1] ** 2
        stream = weighted_pairs(integers_starting_from(1), integers_starting_from(1), weight)
        return take(repeated_weights(stream, weight, 3), 3)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-72.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-72.solution.py mode=raw}
    ```

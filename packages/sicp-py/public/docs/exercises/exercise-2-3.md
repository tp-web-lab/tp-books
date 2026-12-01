---
math: latexmath
---

Title
: Exercise 2.3

Prompt
:
    Implement a representation for rectangles in a plane. (Hint: You may want to make use of exercise <a href="../2.1.2.md#ex-2.2">2.2</a>.) In terms of your constructors and selectors, create functions that compute the perimeter and the area of a given rectangle. Now implement a different representation for rectangles. Can you design your system with suitable abstraction barriers, so that the same perimeter and area functions will work using either representation?
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        v = make_rect(make_point(0, 1), make_point(2, 3))
        return perimeter_rect(v)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-3.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-3.solution.py mode=raw}
    ```

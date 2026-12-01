---
math: latexmath
---

Title
: Exercise 2.50

Prompt
:
    Define the transformation <code>flip_horiz</code>, which flips painters horizontally, and transformations that rotate painters counterclockwise by 180 degrees and 270 degrees.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        p = segments_to_painter([((0, 0), (0.25, 0.75))])
        return [flip_horiz(p)(unit_frame), rotate180(p)(unit_frame), rotate270(p)(unit_frame)]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-50.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-50.solution.py mode=raw}
    ```

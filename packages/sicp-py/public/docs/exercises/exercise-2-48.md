---
math: latexmath
---

Title
: Exercise 2.48

Prompt
:
    A directed line segment in the plane can be represented as a pair of vectors—the vector running from the origin to the start-point of the segment, and the vector running from the origin to the end-point of the segment. Use your vector representation from exercise <a href="../2.2.4.md#ex-2.46">2.46</a> to define a representation for segments with a constructor <code>make_segment</code> and selectors <code>start_segment</code> and <code>end_segment</code>.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        my_start = make_vect(0, 1)
        my_end = make_vect(1, 1)
        my_segment = make_segment(my_start, my_end)
        return my_segment
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-48.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-48.solution.py mode=raw}
    ```

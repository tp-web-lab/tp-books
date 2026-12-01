---
math: latexmath
---

Title
: Exercise 2.51

Prompt
:
    Define the <code>below</code> operation for painters. The function <code>below</code> takes two painters as arguments. The resulting painter, given a frame, draws with the first painter in the bottom of the frame and with the second painter in the top. Define <code>below</code> in two different ways—first by writing a function that is analogous to the <code>beside</code>function given above, and again in terms of <code>beside</code> and suitable rotation operations (from exercise <a href="../2.2.4.md#ex-2.50">2.50</a>).
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        lines = []
        unit_frame = ((0, 0), (1, 0), (0, 1))
        below(x_painter, x_painter)(unit_frame)
        return lines
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-51.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-51.solution.py mode=raw}
    ```

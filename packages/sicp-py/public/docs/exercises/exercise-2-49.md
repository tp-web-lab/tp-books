---
math: latexmath
---

Title
: Exercise 2.49

Prompt
:
    Use <code>segments_to_painter</code> to define the following primitive painters: 
    
    <ol><li> The painter that draws the outline of the designated frame. </li><li> The painter that draws an "X" by connecting opposite corners of the frame. </li><li> The painter that draws a diamond shape by connecting the midpoints of the sides of the frame. </li><li> The <code>wave</code> painter. </li></ol>
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return [outline(unit_frame), x_painter(unit_frame), diamond(unit_frame), wave(unit_frame)]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-49.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-49.solution.py mode=raw}
    ```

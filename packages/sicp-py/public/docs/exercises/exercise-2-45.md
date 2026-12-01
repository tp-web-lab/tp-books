---
math: latexmath
---

Title
: Exercise 2.45

Prompt
:
    The functions <code>right_split</code> and <code>up_split</code> can be expressed as instances of a general splitting operation. Define a function<code>split</code> with the property that evaluating 
    
    ```python
    right_split = split(beside, below)
    up_split = split(below, beside)
    ```
    
     produces functions<code>right_split</code> and <code>up_split</code> with the same behaviors as the ones already defined.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return [right_split(x_painter, 1)(unit_frame), up_split(x_painter, 1)(unit_frame), len(right_split(x_painter, 3)(unit_frame))]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-45.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-45.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 3.67

Prompt
:
    Modify the <code>pairs</code>function so that <code>pairs(integers, integers)</code> will produce the stream of <em>all</em> pairs of integers <tp-math value="(i,j)"></tp-math> (without the condition <tp-math value="i \leq j"></tp-math>). Hint: You will need to mix in an additional stream.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return take(pairs(integers_starting_from(1), integers_starting_from(1)), 16)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-67.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-67.solution.py mode=raw}
    ```

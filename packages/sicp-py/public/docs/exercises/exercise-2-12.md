---
math: latexmath
---

Title
: Exercise 2.12

Prompt
:
    Define a constructor <code>make_center_percent</code> that takes a center and a percentage tolerance and produces the desired interval. You must also define a selector <code>percent</code> that produces the percentage tolerance for a given interval. The <code>center</code> selector is the same as the one shown above.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        my_interval = make_center_percent(6.0, 10)
        return percent(my_interval)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-12.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-12.solution.py mode=raw}
    ```

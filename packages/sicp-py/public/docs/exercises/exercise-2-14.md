---
math: latexmath
---

Title
: Exercise 2.14

Prompt
:
    Demonstrate that Lem is right. Investigate the behavior of the system on a variety of arithmetic expressions. Make some intervals <tp-math value="A"></tp-math> and <tp-math value="B"></tp-math>, and use them in computing the expressions <tp-math value="A/A"></tp-math> and <tp-math value="A/B"></tp-math>. You will get the most insight by using intervals whose width is a small percentage of the center value. Examine the results of the computation in center-percent form (see exercise <a href="../2.1.4.md#ex-2.12">2.12</a>).
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        a, b = ((99, 101), (198, 202))
        return [center_percent(div_interval(a, a)), center_percent(div_interval(a, b))]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-14.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-14.solution.py mode=raw}
    ```

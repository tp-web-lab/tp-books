---
math: latexmath
---

Title
: Exercise 3.4

Prompt
:
    Modify the <code>make_account</code>function of exercise <a href="../3.1.1.md#ex-3.3">3.3</a> by adding another local state variable so that, if an account is accessed more than seven consecutive times with an incorrect password, it invokes the function<code>call_the_cops</code>.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        a = make_account(100, 'rosebud')
        a('rosebad', 'withdraw')(50)
        a('rosebad', 'withdraw')(50)
        a('rosebad', 'withdraw')(50)
        a('rosebad', 'withdraw')(50)
        a('rosebad', 'withdraw')(50)
        a('rosebad', 'withdraw')(50)
        a('rosebad', 'withdraw')(50)
        return a('rosebad', 'withdraw')(50)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-4.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-3-4.solution.py mode=raw}
    ```

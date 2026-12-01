---
math: latexmath
---

Title
: Exercise 2.1

Prompt
:
    Define a better version of <code>make_rat</code> that handles both positive and negative arguments. The function <code>make_rat</code> should normalize the sign so that if the rational number is positive, both the numerator and denominator are positive, and if the rational number is negative, only the numerator is negative.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return make_rat(3, -4)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-1.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-1.solution.py mode=raw}
    ```

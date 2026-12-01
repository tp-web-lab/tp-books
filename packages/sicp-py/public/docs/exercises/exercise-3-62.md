---
math: latexmath
---

Title
: Exercise 3.62

Prompt
:
    Use the results of exercises <a href="../3.5.2.md#ex-3.60">3.60</a> and <a href="../3.5.2.md#ex-3.61">3.61</a> to define a function<code>div_series</code> that divides two power series. The function <code>div_series</code> should work for any two series, provided that the denominator series begins with a nonzero constant term. (If the denominator has a zero constant term, then <code>div_series</code> should signal an error.) Show how to use <code>div_series</code> together with the result of exercise <a href="../3.5.2.md#ex-3.59">3.59</a> to generate the power series for tangent.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        tangent = floats(div_series(trig_series('sin'), trig_series('cos')), 8)
        try:
            div_series(trig_series('cos'), trig_series('sin'))
        except ValueError:
            rejected = True
        else:
            rejected = False
        return [tangent, rejected]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-62.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-62.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 3.33

Prompt
:
    Using primitive multiplier, adder, and constant constraints, define a function<code>averager</code> that takes three connectors <code>a</code>, <code>b</code>, and <code>c</code> as inputs and establishes the constraint that the value of <code>c</code> is the average of the values of <code>a</code> and <code>b</code>.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        a = make_connector()
        b = make_connector()
        c = make_connector()
        averager(a, b, c)
        probe('c', c)
        probe('b', b)
        probe('a', a)
        set_value(a, 25, 'user')
        set_value(c, 125, 'user')
        forget_value(a, 'user')
        forget_value(c, 'user')
        set_value(a, 7, 'user')
        return set_value(b, 13, 'user')
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-33.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-3-33.solution.py mode=raw}
    ```

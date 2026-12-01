---
math: latexmath
---

Title
: Exercise 3.35

Prompt
:
    Ben Bitdiddle tells Louis that one way to avoid the trouble in exercise <a href="../3.3.5.md#ex-3.34">3.34</a> is to define a squarer as a new primitive constraint. Fill in the missing portions in Ben's outline for a function to implement such a constraint: 
    
    ```python
    def squarer(a, b):
        def process_new_value():
            if has_value(b):
                if get_value(b) < 0:
                    error('square less than 0 -- squarer', get_value(b))
                else:
                    alternative_1
            else:
                alternative_2
        def process_forget_value():
            body_1
        def me(request):
            body_2
        statements
        return me
    ```
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    import math as _math
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        a = make_connector()
        b = make_connector()
        squarer(a, b)
        probe('a', a)
        probe('b', b)
        return set_value(a, 3, 'user')
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-35.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-3-35.solution.py mode=raw}
    ```

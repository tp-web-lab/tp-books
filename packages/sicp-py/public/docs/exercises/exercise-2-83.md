---
math: latexmath
---

Title
: Exercise 2.83

Prompt
:
    Suppose you are designing a generic arithmetic system for dealing with the tower of types shown in figure <a href="../2.5.2.md#fig-2.25">2.25</a>: integer, rational, real, complex. For each type (except complex), design a function that raises objects of that type one level in the tower. Show how to install a generic <code>promote</code> operation that will work for each type (except complex).
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Definitions used below.
    def pair(a, b):
        return [a, b]
    
    def llist(*args):
        result = None
        for x in reversed(args):
            result = pair(x, result)
        return result
    
    import math as _math
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        operation_table = make_table()
        get = operation_table('lookup')
        put = operation_table('insert')
        install_python_number_package()
        install_rational_package()
        install_rectangular_package()
        install_polar_package()
        install_complex_package()
        coercion_list = None
        put('promote', llist('python_number'), lambda x: make_rational(x, 1))
        a = make_python_number(2)
        b = make_rational(2, 3)
        return promote(a)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-83.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-83.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 2.82

Prompt
:
    Show how to generalize <code>apply_generic</code> to handle coercion in the general case of multiple arguments. One strategy is to attempt to coerce all the arguments to the type of the first argument, then to the type of the second argument, and so on. Give an example of a situation where this strategy (and likewise the two-argument version given above) is not sufficiently general. (Hint: Consider the case where there are some suitable mixed-type operations present in the table that will not be tried.)
    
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
        install_rectangular_package()
        install_polar_package()
        install_complex_package()
        coercion_list = None
        put_coercion('python_number', 'complex', python_number_to_complex)
        put('add', llist('complex', 'complex', 'complex'), lambda x, y, z: attach_tag('complex', make_complex_from_real_imag(real_part(x) + real_part(y) + real_part(z), imag_part(x) + imag_part(y) + imag_part(z))))
        c = make_complex_from_real_imag(4, 3)
        n = make_python_number(7)
        return add_three(c, c, n)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-82.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-82.solution.py mode=raw}
    ```

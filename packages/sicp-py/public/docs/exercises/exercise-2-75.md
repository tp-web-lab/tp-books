---
math: latexmath
---

Title
: Exercise 2.75

Prompt
:
    Implement the constructor <code>make_from_mag_ang</code> in message-passing style. This function should be analogous to the <code>make_from_real_imag</code>function given above.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    import math as _math
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        operation_table = make_table()
        get = operation_table('lookup')
        put = operation_table('insert')
        install_rectangular_package()
        print(install_polar_package())
        my_complex_number = make_from_mag_ang(3.0, 0.7)
        result = add_complex(my_complex_number, my_complex_number)
        return real_part(result)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-75.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-75.solution.py mode=raw}
    ```

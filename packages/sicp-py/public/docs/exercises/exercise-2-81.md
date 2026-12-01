---
math: latexmath
---

Title
: Exercise 2.81

Prompt
:
    Louis Reasoner has noticed that <code>apply_generic</code> may try to coerce the arguments to each other's type even if they already have the same type. Therefore, he reasons, we need to put functions in the coercion table to "coerce" arguments of each type to their own type. For example, in addition to the <code>python_number_to_complex</code> coercion shown above, he would do: 
    
    ```python
    def python_number_to_python_number(n): return n
    
    def complex_to_complex(n): return n
    
    put_coercion('python_number', 'python_number',
                 python_number_to_python_number)
    put_coercion('complex', 'complex', complex_to_complex)
    ```
    
    
    
    <ol><li> With Louis's coercion functions installed, what happens if <code>apply_generic</code> is called with two arguments of type <code>&#x27;complex&#x27;</code> or two arguments of type <code>&#x27;python_number&#x27;</code> for an operation that is not found in the table for those types? For example, assume that we've defined a generic exponentiation operation: 
    
    ```python
    def exp(x, y):
        return apply_generic('exp', llist(x, y))
    ```
    
     and have put a function for exponentiation in the Python-number package but not in any other package: 
    
    ```python
    # following added to Python-number package
    put('exp', llist('python_number', 'python_number'),
        lambda x, y: tag(math_pow(x, y))) # using primitive math_pow
    ```
    
     What happens if we call <code>exp</code> with two complex numbers as arguments? </li><li> Is Louis correct that something had to be done about coercion with arguments of the same type, or does <code>apply_generic</code> work correctly as is? </li><li> Modify <code>apply_generic</code> so that it doesn't try coercion if the two arguments have the same type. </li></ol>
    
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
        install_polar_package()
        install_complex_package()
        coercion_list = None
        install_python_number_package()
        put_coercion('python_number', 'python_number', python_number_to_python_number)
        put_coercion('complex', 'complex', complex_to_complex)
        c = make_python_number(4)
        d = make_python_number(2)
        return exp(c, d)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-81.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-81.solution.py mode=raw}
    ```

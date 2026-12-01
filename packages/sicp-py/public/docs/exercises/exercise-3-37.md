---
math: latexmath
---

Title
: Exercise 3.37

Prompt
:
    The <code>celsius_fahrenheit_converter</code>function is cumbersome when compared with a more expression-oriented style of definition, such as 
    
    ```python
    def celsius_fahrenheit_converter(x):
        return cplus(cmul(cdiv(cv(9), cv(5)), x), cv(32))
    
    C = make_connector()
    F = celsius_fahrenheit_converter(C)
    ```
    
     Here <code>cplus</code>,<code>cmul</code>, etc. are the "constraint" versions of the arithmetic operations. For example, <code>cplus</code> takes two connectors as arguments and returns a connector that is related to these by an adder constraint: 
    
    ```python
    def cplus(x, y):
        z = make_connector()
        adder(x, y, z)
        return z
    ```
    
     Define analogous functions<code>cminus</code>,<code>cmul</code>,<code>cdiv</code>, and <code>cv</code> (constant value) that enable us to define compound constraints as in the converter example above.<tp-ref href="^note-3.3.5-3"></tp-ref>
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        C = make_connector()
        F = make_connector()
        C = make_connector()
        F = cplus(cmul(cdiv(cv(9), cv(5)), C), cv(32))
        set_value(C, 25, 'user')
        forward = get_value(F)
        forget_value(C, 'user')
        set_value(F, 212, 'user')
        return [forward, get_value(C), get_value(cminus(cv(8), cv(3)))]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-37.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-37.solution.py mode=raw}
    ```

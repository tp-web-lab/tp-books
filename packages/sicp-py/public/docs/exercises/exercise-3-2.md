---
math: latexmath
---

Title
: Exercise 3.2

Prompt
:
    In software-testing applications, it is useful to be able to count the number of times a given function is called during the course of a computation. Write a function<code>make_monitored</code> that takes as input a function,<code>f</code>, that itself takes one input. The result returned by <code>make_monitored</code> is a third function, say <code>mf</code>, that keeps track of the number of times it has been called by maintaining an internal counter. If the input to <code>mf</code> is the string <code>&#x27;how many calls&#x27;</code>, then <code>mf</code> returns the value of the counter. If the input is the string <code>&#x27;reset count&#x27;</code>, then <code>mf</code> resets the counter to zero. For any other input, <code>mf</code> returns the result of calling <code>f</code> on that input and increments the counter. For instance, we could make a monitored version of the <code>sqrt</code>function:
    
    ```python
    s = make_monitored(math_sqrt)
    ```
    
    
    
    ```python
    print(s(100))
    ```
    
    
    
    ```text
    10.0
    ```
    
    
    
    ```python
    print(s('how many calls'))
    ```
    
    
    
    ```text
    1
    ```
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Definitions used below.
    math_sqrt = _math.sqrt
    
    import math as _math
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        s = make_monitored(math_sqrt)
        s(100)
        print(s('how many calls'))
        s(5)
        return s('how many calls')
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-2.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-2.solution.py mode=raw}
    ```

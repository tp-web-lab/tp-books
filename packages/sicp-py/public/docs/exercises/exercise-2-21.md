---
math: latexmath
---

Title
: Exercise 2.21

Prompt
:
    The function<code>square_llist</code> takes a linked list of numbers as argument and returns a linked list of the squares of those numbers. 
    
    ```python
    print(square_llist(llist(1, 2, 3, 4)))
    ```
    
    
    
    ```text
    [1, [4, [9, [16, None]]]]
    ```
    
     Here are two different definitions of <code>square_llist</code>. Complete both of them by filling in the missing expressions: 
    
    ```python
    def square_llist(items):
        return (None if is_none(items)
                else pair(..., ...))
    ```
    
    
    
    ```python
    def square_llist(items):
        return map(..., ...)
    ```
    
    Replace each `...` placeholder with the missing code.
    
    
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
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return square_llist(llist(1, 2, 3, 4))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-21.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-21.solution.py mode=raw}
    ```

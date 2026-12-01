---
math: latexmath
---

Title
: Exercise 2.18

Prompt
:
    Define a function<code>reverse</code> that takes a linked list as argument and returns a linked list of the same elements in reverse order: 
    
    ```python
    print_llist(reverse(llist(1, 4, 9, 16, 25)))
    ```
    
    
    
    ```text
    llist(25, 16, 9, 4, 1)
    ```
    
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
    
    def head(p):
        return p[0]
    
    def is_none(x):
        return x is None
    
    def tail(p):
        return p[1]
    
    def reverse(xs):
        reversed_acc = None
        while not is_none(xs):
            reversed_acc = pair(head(xs), reversed_acc)
            xs = tail(xs)
        return reversed_acc
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return reverse(llist(1, 4, 5, 9, 16, 25))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-18.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-18.solution.py mode=raw}
    ```

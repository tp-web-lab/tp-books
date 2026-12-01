---
math: latexmath
---

Title
: Exercise 2.33

Prompt
:
    Fill in the missing expressions to complete the following definitions of some basic linked-list-manipulation operations as accumulations: 
    
    ```python
    def map(f, sequence):
        return reduce(lambda x, y: ...,
                          None, sequence)
    def append(seq1, seq2):
        return reduce(pair, ..., ...)
    def length(sequence):
        return reduce(..., 0, sequence)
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
    
    def map(f, xs):
        acc = None
        while not is_none(xs):
            acc = pair(f(head(xs)), acc)
            xs = tail(xs)
        return reverse(acc)
    
    math_sqrt = _math.sqrt
    
    import math as _math
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return map(math_sqrt, llist(1, 2, 3, 4))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-33.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-33.solution.py mode=raw}
    ```

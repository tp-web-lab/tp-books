---
math: latexmath
---

Title
: Exercise 2.39

Prompt
:
    Complete the following definitions of <code>reverse</code> (exercise <a href="../2.2.1.md#ex-2.18">2.18</a>) in terms of <code>fold_right</code> and <code>fold_left</code> from exercise <a href="../2.2.3.md#ex-2.38">2.38</a>: 
    
    ```python
    def reverse(sequence):
        return fold_right(lambda x, y: ..., None, sequence)
    ```
    
    
    
    ```python
    def reverse(sequence):
        return fold_left(lambda x, y: ..., None, sequence)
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
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return reverse(llist(1, 4, 5, 9, 16, 25))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-39.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-39.solution.py mode=raw}
    ```

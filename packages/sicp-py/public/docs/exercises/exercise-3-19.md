---
math: latexmath
---

Title
: Exercise 3.19

Prompt
:
    Redo exercise <a href="../3.3.1.md#ex-3.18">3.18</a> using an algorithm that takes only a constant amount of space. (This requires a very clever idea.)
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Definitions used below.
    def head(p):
        return p[0]
    
    def is_none(x):
        return x is None
    
    def pair(a, b):
        return [a, b]
    
    def tail(p):
        return p[1]
    
    def append(xs, ys):
        elements = []
        while not is_none(xs):
            elements.append(head(xs))
            xs = tail(xs)
        result = ys
        for x in reversed(elements):
            result = pair(x, result)
        return result
    
    def llist(*args):
        result = None
        for x in reversed(args):
            result = pair(x, result)
        return result
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        c = make_cycle(llist('c', 'd', 'e'))
        c1 = append(llist('a', 'b'), c)
        return contains_cycle(c1)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-19.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-3-19.solution.py mode=raw}
    ```

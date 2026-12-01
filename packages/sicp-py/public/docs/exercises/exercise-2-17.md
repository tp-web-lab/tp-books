---
math: latexmath
---

Title
: Exercise 2.17

Prompt
:
    Define a function<code>last_pair</code> that returns the linked list that contains only the last element of a given (nonempty) linked list: 
    
    ```python
    print_llist(last_pair(llist(23, 72, 149, 34)))
    ```
    
    
    
    ```text
    llist(34)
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
    
    def is_pair(x):
        return isinstance(x, list) and len(x) == 2
    
    def _is_llist_shape(xs):
        return xs is None or (is_pair(xs) and _is_llist_shape(xs[1]))
    
    def _print_llist_str(xs):
        if not _is_llist_shape(xs):
            if not is_pair(xs):
                return repr(xs)
            return '[' + _print_llist_str(xs[0]) + ', ' + _print_llist_str(xs[1]) + ']'
        parts = []
        current = xs
        while is_pair(current):
            parts.append(_print_llist_str(current[0]))
            current = current[1]
        return 'llist(' + ', '.join(parts) + ')'
    
    def print_llist(xs):
        print(_print_llist_str(xs))
        return None
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return print_llist(last_pair(llist(23, 72, 149, 34)))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-17.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-17.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 2.27

Prompt
:
    Modify your <code>reverse</code>function of exercise <a href="../2.2.1.md#ex-2.18">2.18</a> to produce a <code>deep_reverse</code>function that takes a linked list as argument and returns as its value the linked list with its elements reversed and with all sublists deep-reversed as well. For example, 
    
    ```python
    x = llist(llist(1, 2), llist(3, 4))
    ```
    
    
    
    ```python
    print_llist(x)
    ```
    
    
    
    ```text
    llist(llist(1, 2), llist(3, 4))
    ```
    
    
    
    ```python
    print_llist(reverse(x))
    ```
    
    
    
    ```text
    llist(llist(3, 4), llist(1, 2))
    ```
    
    
    
    ```python
    print_llist(deep_reverse(x))
    ```
    
    
    
    ```text
    llist(llist(4, 3), llist(2, 1))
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
        x = llist(llist(1, 2), llist(3, 4))
        return print_llist(deep_reverse(x))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-27.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-27.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 2.30

Prompt
:
    Define a function<code>square_tree</code> analogous to the <code>square_llist</code>function of exercise <a href="../2.2.1.md#ex-2.21">2.21</a>. That is, <code>square_tree</code> should behave as follows: 
    
    ```python
    print_llist(square_tree(llist(1,
                            llist(2, llist(3, 4), 5), 
                            llist(6, 7))))
    ```
    
    
    
    ```text
    llist(1, llist(4, llist(9, 16), 25), llist(36, 49)))
    ```
    
    Define <code>square_tree</code> both directly (i.e., without using any higher-order functions) and also by using <code>map</code> and recursion.
    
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
        return print_llist(square_tree(llist(1, llist(2, llist(3, 4), 5), llist(6, 7))))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-30.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-30.solution.py mode=raw}
    ```

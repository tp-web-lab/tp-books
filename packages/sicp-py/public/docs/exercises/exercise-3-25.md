---
math: latexmath
---

Title
: Exercise 3.25

Prompt
:
    Generalizing one- and two-dimensional tables, show how to implement a table in which values are stored under an arbitrary number of keys and different values may be stored under different numbers of keys. The <code>lookup</code> and <code>insert</code>functions should take as input a linked list of keys used to access the table.
    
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
        table = make_table(lambda a, b: a == b)
        get = table('lookup')
        put = table('insert')
        show = table('show')
        put(llist('a'), 1)
        put(llist('b', 'c'), 2)
        put(llist('d', 'e', 'f'), 3)
        print(get(llist('a')))
        print(get(llist('b', 'c')))
        print(get(llist('d', 'e', 'f')))
        put(llist('a', 'b'), 1)
        print(get(llist('a')))
        put(llist('b', 'c', 'd'), 2)
        print(get(llist('b', 'c')))
        put(llist('b'), 1)
        return get(llist('b'))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-25.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-3-25.solution.py mode=raw}
    ```

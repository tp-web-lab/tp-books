---
math: latexmath
---

Title
: Exercise 2.25

Prompt
:
    Give combinations of <code>head</code>s and <code>tail</code>s that will pick 7 from each of the following linked lists, given in linked-list notation:
    
    ```python
    llist(1, 3, llist(5, 7), 9)
    
    llist(llist(7))
    
    llist(1, llist(2, llist(3, llist(4, llist(5, llist(6, 7))))))
    ```
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Definitions used below.
    def head(p):
        return p[0]
    
    def pair(a, b):
        return [a, b]
    
    def llist(*args):
        result = None
        for x in reversed(args):
            result = pair(x, result)
        return result
    
    def tail(p):
        return p[1]
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        first = llist(1, 3, llist(5, 7), 9)
        second = llist(llist(7))
        third = llist(1, llist(2, llist(3, llist(4, llist(5, llist(6, 7))))))
        a = head(tail(head(tail(tail(first)))))
        b = head(head(second))
        c = third
        for _ in range(6):
            c = head(tail(c))
        return [a, b, c]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-25.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-25.solution.py mode=raw}
    ```

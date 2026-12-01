---
math: latexmath
---

Title
: Exercise 3.18

Prompt
:
    Write a function that examines a linked list and determines whether it contains a cycle, that is, whether a program that tried to find the end of the linked list by taking successive <code>tail</code>s would go into an infinite loop. Exercise <a href="../3.3.1.md#ex-3.13">3.13</a> constructed such linked lists.
    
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
    
    def set_tail(p, value):
        p[1] = value
    
    def tail(p):
        return p[1]
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        three_list = llist('a', 'b', 'c')
        cycle = llist('g', 'h', 'i')
        set_tail(tail(tail(cycle)), cycle)
        print(contains_cycle(three_list))
        return contains_cycle(cycle)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-18.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-3-18.solution.py mode=raw}
    ```

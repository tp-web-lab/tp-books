---
math: latexmath
---

Title
: Exercise 3.17

Prompt
:
    Devise a correct version of the <code>count_pairs</code>function of exercise <a href="../3.3.1.md#ex-3.16">3.16</a> that returns the number of distinct pairs in any structure. (Hint: Traverse the structure, maintaining an auxiliary data structure that is used to keep track of which pairs have already been counted.)
    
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
        one = pair('d', 'e')
        two = pair(one, one)
        four_list = pair(two, 'f')
        seven_list = pair(two, two)
        cycle = llist('g', 'h', 'i')
        set_tail(tail(tail(cycle)), cycle)
        print(count_pairs(three_list))
        print(count_pairs(four_list))
        print(count_pairs(seven_list))
        return count_pairs(cycle)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-17.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-3-17.solution.py mode=raw}
    ```

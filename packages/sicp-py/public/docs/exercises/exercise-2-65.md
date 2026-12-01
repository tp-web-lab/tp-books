---
math: latexmath
---

Title
: Exercise 2.65

Prompt
:
    Use the results of exercises <a href="../2.3.3.md#ex-2.63">2.63</a> and <a href="../2.3.3.md#ex-2.64">2.64</a> to give <tp-math value="\Theta(n)"></tp-math> implementations of <code>union_set</code> and <code>intersection_set</code> for sets implemented as (balanced) binary trees.<tp-ref href="^note-2.3.3-5"></tp-ref>
    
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
        return tree_to_llist_2(union_set_as_tree(llist_to_tree(llist(1, 3, 5, 7)), llist_to_tree(llist(2, 4, 6, 8))))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-65.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-65.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 3.24

Prompt
:
    In the table implementations above, the keys are tested for equality using <code>==</code> (called by <code>assoc</code>). This is not always the appropriate test. For instance, we might have a table with numeric keys in which we don't need an exact match to the number we're looking up, but only a number within some tolerance of it. Design a table constructor <code>make_table</code> that takes as an argument a <code>same_key</code>function that will be used to test "equality" of keys. The function <code>make_table</code> should return a <code>dispatch</code>function that can be used to access appropriate <code>lookup</code> and <code>insert</code>functions for a local table.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        operation_table = make_table(lambda a, b: a == b)
        get = operation_table('lookup')
        put = operation_table('insert')
        put('a', 1)
        put('a', 2)
        put('b', 3)
        return [get('a'), get('b'), get('missing')]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-24.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-24.solution.py mode=raw}
    ```

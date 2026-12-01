---
math: latexmath
---

Title
: Exercise 3.26

Prompt
:
    To search a table as implemented above, one needs to scan through the linked list of records. This is basically the unordered linked list representation of section <a href="../2.3.3.md">2.3.3</a>. For large tables, it may be more efficient to structure the table in a different manner. Describe a table implementation where the (key, value) records are organized using a binary tree, assuming that keys can be ordered in some way (e.g., numerically or alphabetically). (Compare exercise <a href="../2.3.3.md#ex-2.66">2.66</a> of chapter <a href="../2.md">2</a>.)
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        t = make_table()
        get = t('lookup')
        put = t('insert')
        show_table = t('print')
        put(3, 'd')
        put(1, 'a')
        put(2, 'b')
        put(2, 'c')
        put(4, 'e')
        put(5, 'f')
        show_table()
        return get(2)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-26.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-3-26.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 2.66

Prompt
:
    Implement the <code>lookup</code>function for the case where the set of records is structured as a binary tree, ordered by the numerical values of the keys.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        my_fav_planets = make_tree(make_record(4, 'Mars'), make_tree(make_record(2, 'Venus'), None, make_tree(make_record(3, 'Earth'), None, None)), make_tree(make_record(6, 'Saturn'), make_tree(make_record(5, 'Jupiter'), None, None), None))
        return lookup(3, my_fav_planets)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-66.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-66.solution.py mode=raw}
    ```

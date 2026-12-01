---
math: latexmath
---

Title
: Exercise 2.60

Prompt
:
    We specified that a set would be represented as a linked list with no duplicates. Now suppose we allow duplicates. For instance, the set <tp-math value="\{1,2,3\}"></tp-math> could be represented as the linked list <code>llist(2, 3, 2, 1, 3, 2, 2)</code>. Design functions<code>is_element_of_set</code>, <code>adjoin_set</code>,<code>union_set</code>, and <code>intersection_set</code> that operate on this representation. How does the efficiency of each compare with the corresponding function for the non-duplicate representation? Are there applications for which you would use this representation in preference to the non-duplicate one?
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return union_set(adjoin_set(10, adjoin_set(20, adjoin_set(30, None))), adjoin_set(10, adjoin_set(15, adjoin_set(20, None))))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-60.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-60.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 3.23

Prompt
:
    A <em>deque</em> ("double-ended queue") is a sequence in which items can be inserted and deleted either at the front or at the rear. Operations on deques are the constructor <code>make_deque</code>, the predicate <code>is_empty_deque</code>, selectors <code>front_deque</code> and <code>rear_deque</code>, and mutators <code>front_insert_deque</code>, <code>front_delete_deque</code>, <code>rear_insert_deque</code>, and <code>rear_delete_deque</code>. Show how to represent deques using pairs, and give implementations of the operations.<tp-ref href="^note-3.3.2-2"></tp-ref> All operations should be accomplished in <tp-math value="\Theta(1)"></tp-math> steps.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        q = make_deque()
        rear_insert_deque(q, 2)
        front_insert_deque(q, 1)
        rear_insert_deque(q, 3)
        values = [front_delete_deque(q), rear_delete_deque(q), rear_delete_deque(q), is_empty_deque(q)]
        try:
            front_deque(q)
        except IndexError:
            values.append('empty rejected')
        return values
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-23.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-23.solution.py mode=raw}
    ```

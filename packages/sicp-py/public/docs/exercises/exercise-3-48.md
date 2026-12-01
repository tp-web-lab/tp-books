---
math: latexmath
---

Title
: Exercise 3.48

Prompt
:
    Explain in detail why the deadlock-avoidance method described above, (i.e., the accounts are numbered, and each thread attempts to acquire the smaller-numbered account first) avoids deadlock in the exchange problem. Rewrite <code>serialized_exchange</code> to incorporate this idea. (You will also need to modify <code>make_account</code> so that each account is created with a number, which can be accessed by sending an appropriate message.)
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        events = []
        a = make_account(1, 10, events)
        b = make_account(2, 20, events)
        serialized_exchange(b, a)
        return [a['balance'], b['balance'], events]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-48.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-48.solution.py mode=raw}
    ```

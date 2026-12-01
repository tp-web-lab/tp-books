---
math: latexmath
---

Title
: Exercise 3.22

Prompt
:
    Instead of representing a queue as a pair of pointers, we can build a queue as a function with local state. The local state will consist of pointers to the beginning and the end of an ordinary linked list. Thus, the <code>make_queue</code>function will have the form 
    
    ```python
    def make_queue():
        front_ptr = ...
        rear_ptr = ...
        # definitions of internal functions
        def dispatch(m): ...
        return dispatch
    ```
    
     Complete the definition of <code>make_queue</code> and provide implementations of the queue operations using this representation.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        q = make_queue()
        print_queue(q)
        insert_queue(q, 'a')
        print_queue(q)
        insert_queue(q, 'b')
        print_queue(q)
        delete_queue(q)
        return print_queue(q)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-22.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-3-22.solution.py mode=raw}
    ```

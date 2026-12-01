---
math: latexmath
---

Title
: Exercise 2.47

Prompt
:
    Here are two possible constructors for frames: 
    
    ```python
    def make_frame(origin, edge1, edge2):
        return llist(origin, edge1, edge2)
    
    def make_frame(origin, edge1, edge2):
        return pair(origin, pair(edge1, edge2))
    ```
    
     For each constructor supply the appropriate selectors to produce an implementation for frames.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        my_origin = make_vect(1, 2)
        my_edge_1 = make_vect(3, 4)
        my_edge_2 = make_vect(5, 6)
        my_frame = make_frame(my_origin, my_edge_1, my_edge_2)
        return edge2_frame(my_frame)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-47.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-47.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 3.64

Prompt
:
    Write a function <code>stream_limit</code> that takes as arguments a stream and a number (the tolerance). It should examine the stream until it finds two successive elements that differ in absolute value by less than the tolerance, and return the second of the two elements. Using this, we could compute square roots up to a given tolerance by 
    
    ```python
    def sqrt(x, tolerance):
        return stream_limit(sqrt_stream(x), tolerance)
    ```
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return [stream_limit(sqrt_stream(x), 1e-10) for x in (1, 2, 9)]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-64.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-64.solution.py mode=raw}
    ```

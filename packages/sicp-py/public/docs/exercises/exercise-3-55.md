---
math: latexmath
---

Title
: Exercise 3.55

Prompt
:
    Define a function<code>partial_sums</code> that takes as argument a stream <tp-math value="S"></tp-math> and returns the stream whose elements are <tp-math value="S_0, S_0+S_1, S_0+S_1+S_2,"></tp-math>…. For example, <code>partial_sums(integers)</code> should be the stream <tp-math value="1, 3, 6, 10, 15,\ldots"></tp-math>.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return [take(partial_sums(integers_starting_from(1)), 6), take(partial_sums(stream_from([2, -2, 5])), 3)]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-55.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-55.solution.py mode=raw}
    ```

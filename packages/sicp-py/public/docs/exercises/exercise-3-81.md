---
math: latexmath
---

Title
: Exercise 3.81

Prompt
:
    Exercise <a href="../3.1.2.md#ex-3.6">3.6</a> discussed generalizing the random-number generator to allow one to reset the random-number sequence so as to produce repeatable sequences of "random" numbers. Produce a stream formulation of this same generator that operates on an input stream of requests to <code>&#x27;generate&#x27;</code> a new random number or to <code>&#x27;reset&#x27;</code> the sequence to a specified value and that produces the desired stream of random numbers. Don't use reassignment in your solution.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return take(random_stream(stream_from(['generate', ('reset', 123456789), 'generate', 'generate'])), 4)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-81.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-81.solution.py mode=raw}
    ```

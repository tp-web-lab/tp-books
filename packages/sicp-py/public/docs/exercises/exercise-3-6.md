---
math: latexmath
---

Title
: Exercise 3.6

Prompt
:
    It is useful to be able to reset a random-number generator to produce a sequence starting from a given value. Design a new <code>rand</code>function that is called with an argument that is either the string <code>&#x27;generate&#x27;</code> or the string <code>&#x27;reset&#x27;</code> and behaves as follows: <code>rand(&#x27;generate&#x27;)</code> produces a new random number; <code>rand(&#x27;reset&#x27;)(</code><code>new-value</code><code>)</code> resets the internal state variable to the designated <code>new-value</code>. Thus, by resetting the state, one can generate repeatable sequences. These are very handy to have when testing and debugging programs that use random numbers.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        state = 2
        print(rand('generate'))
        print(rand('generate'))
        print(rand('generate'))
        rand('reset')(2)
        print(rand('generate'))
        print(rand('generate'))
        return rand('generate')
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-6.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-3-6.solution.py mode=raw}
    ```

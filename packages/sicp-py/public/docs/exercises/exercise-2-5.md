---
math: latexmath
---

Title
: Exercise 2.5

Prompt
:
    Show that we can represent pairs of nonnegative integers using only numbers and arithmetic operations if we represent the pair <tp-math value="a"></tp-math> and <tp-math value="b"></tp-math> as the integer that is the product <tp-math value="2^a 3^b"></tp-math>. Give the corresponding definitions of the functions<code>pair</code>,<code>head</code>, and <code>tail</code>.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Definitions used below.
    def pair(a, b):
        return [a, b]
    
    def tail(p):
        return p[1]
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return tail(pair(3, 4))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-5.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-5.solution.py mode=raw}
    ```

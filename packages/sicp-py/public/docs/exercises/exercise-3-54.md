---
math: latexmath
---

Title
: Exercise 3.54

Prompt
:
    Define a function<code>mul_streams</code>, analogous to <code>add_streams</code>, that produces the elementwise product of its two input streams. Use this together with the stream of <code>integers</code> to complete the following definition of the stream whose <tp-math value="n"></tp-math>th element (counting from 0) is <tp-math value="n+1"></tp-math> factorial: 
    
    ```python
    factorials = pair(1, lambda: mul_streams(..., ...))
    ```
    
    Replace each `...` placeholder with the missing code.
    
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return take(factorial_stream(), 8)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-54.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-54.solution.py mode=raw}
    ```

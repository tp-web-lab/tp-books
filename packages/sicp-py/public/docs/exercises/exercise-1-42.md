---
math: latexmath
---

Title
: Exercise 1.42

Prompt
:
    Let <tp-math value="f"></tp-math> and <tp-math value="g"></tp-math> be two one-argument functions. The <em>composition</em><tp-math value="f"></tp-math> after <tp-math value="g"></tp-math> is defined to be the function <tp-math value="x\mapsto f(g(x))"></tp-math>. Define a function<code>compose</code> that implements composition. For example, if <code>inc</code> is a function that adds 1 to its argument, 
    
    ```python
    print(compose(square, inc)(6))
    ```
    
    
    
    ```text
    49
    ```
    
    returns 49.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return compose(square, inc)(6)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-42.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-1-42.solution.py mode=raw}
    ```

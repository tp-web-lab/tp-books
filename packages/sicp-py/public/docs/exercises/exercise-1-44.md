---
math: latexmath
---

Title
: Exercise 1.44

Prompt
:
    The idea of <em>smoothing</em> a function is an important concept in signal processing. If <tp-math value="f"></tp-math> is a function and <tp-math value="dx"></tp-math> is some small number, then the smoothed version of <tp-math value="f"></tp-math> is the function whose value at a point <tp-math value="x"></tp-math> is the average of <tp-math value="f(x-dx)"></tp-math>, <tp-math value="f(x)"></tp-math>, and <tp-math value="f(x+dx)"></tp-math>. Write a function<code>smooth</code> that takes as input a function that computes <tp-math value="f"></tp-math> and returns a function that computes the smoothed <tp-math value="f"></tp-math>. It is sometimes valuable to repeatedly smooth a function (that is, smooth the smoothed function, and so on) to obtained the <em><tp-math value="n"></tp-math>-fold smoothed function</em>. Show how to generate the <tp-math value="n"></tp-math>-fold smoothed function of any given function using <code>smooth</code> and <code>repeated</code> from exercise <a href="../1.3.4.md#ex-1.43">1.43</a>.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        dx = 1e-05
        return n_fold_smooth(cube, 5)(4)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-44.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-1-44.solution.py mode=raw}
    ```

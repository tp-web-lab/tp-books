---
math: latexmath
---

Title
: Exercise 1.44

Prompt
:
    The idea of <em>smoothing</em> a function is an important concept in signal processing. If <tp-math value="f"></tp-math> is a function and <tp-math value="dx"></tp-math> is some small number, then the smoothed version of <tp-math value="f"></tp-math> is the function whose value at a point <tp-math value="x"></tp-math> is the average of <tp-math value="f(x-dx)"></tp-math>, <tp-math value="f(x)"></tp-math>, and <tp-math value="f(x+dx)"></tp-math>. Write a function<code>smooth</code> that takes as input a function that computes <tp-math value="f"></tp-math> and returns a function that computes the smoothed <tp-math value="f"></tp-math>. It is sometimes valuable to repeatedly smooth a function (that is, smooth the smoothed function, and so on) to obtained the <em><tp-math value="n"></tp-math>-fold smoothed function</em>. Show how to generate the <tp-math value="n"></tp-math>-fold smoothed function of any given function using <code>smooth</code> and <code>repeated</code> from exercise <a href="../1.3.4.md#ex-1.43">1.43</a>.

Program
:
    ```javascript
    function run_exercise() {
      throw new Error("Implement this exercise");
    }
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-44.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-44.solution.js mode=raw}
    ```

    <span id="example-1.3.4-21"></span>
    
    
    
    ```javascript
    const dx = 0.00001;
    function smooth(f) {
        return x => (f(x - dx) + f(x) + f(x + dx)) / 3;
    }
    function n_fold_smooth(f, n) {
        return repeated(smooth, n)(f);
    }
    ```

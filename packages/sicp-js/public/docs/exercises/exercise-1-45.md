---
math: latexmath
---

Title
: Exercise 1.45

Prompt
:
    We saw in section <a href="../1.3.3.md">1.3.3</a> that attempting to compute square roots by naively finding a fixed point of <tp-math value="y\mapsto x/y"></tp-math> does not converge, and that this can be fixed by average damping. The same method works for finding cube roots as fixed points of the average-damped <tp-math value="y\mapsto x/y^2"></tp-math>. Unfortunately, the process does not work for fourth roots—a single average damp is not enough to make a fixed-point search for <tp-math value="y\mapsto x/y^3"></tp-math> converge. On the other hand, if we average-damp twice (i.e., use the average damp of the average damp of <tp-math value="y\mapsto x/y^3"></tp-math>) the fixed-point search does converge. Do some experiments to determine how many average damps are required to compute <tp-math value="n"></tp-math>th roots as a fixed-point search based upon repeated average damping of <tp-math value="y\mapsto x/y^{n-1}"></tp-math>. Use this to implement a simple function for computing <tp-math value="n"></tp-math>th roots using <code>fixed_point</code>,<code>average_damp</code>, and the <code>repeated</code>function of exercise <a href="../1.3.4.md#ex-1.43">1.43</a>. Assume that any arithmetic operations you need are available as primitives.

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
: `exercise-1-45.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-45.solution.js mode=raw}
    ```

    <span id="example-1.3.4-22"></span>
    
    
    
    ```javascript
    function nth_root(n, x) {
        return fixed_point(repeated(average_damp, 
                                    math_floor(math_log2(n)))
                           (y => x / fast_expt(y, n - 1)),
                           1);
    }
    ```

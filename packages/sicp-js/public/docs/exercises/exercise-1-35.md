---
math: latexmath
---

Title
: Exercise 1.35

Prompt
:
    Show that the golden ratio <tp-math value="\phi"></tp-math> (section <a href="../1.2.2.md">1.2.2</a>) is a fixed point of the transformation <tp-math value="x \mapsto 1 + 1/x"></tp-math>, and use this fact to compute <tp-math value="\phi"></tp-math> by means of the <code>fixed_point</code> function.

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
: `exercise-1-35.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-35.solution.js mode=raw}
    ```

    The fixed point of the function is <tp-math displaystyle value=" 1 + 1 / x = x "></tp-math> Solving for x, we get <tp-math displaystyle value=" x^2 = x + 1 "></tp-math><tp-math displaystyle value=" x^2 - x - 1 = 0 "></tp-math> Using the quadratic equation to solve for <tp-math value="x"></tp-math>, we find that one of the roots of this equation is the golden ratio <tp-math value="(1+\sqrt{5})/2"></tp-math>. 
    
    <span id="example-1.3.3-11"></span>
    
    
    
    ```javascript
    fixed_point(x => 1 + (1 / x), 1);
    ```

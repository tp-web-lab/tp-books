---
math: latexmath
---

Title
: Exercise 1.39

Prompt
:
    A continued fraction representation of the tangent function was published in 1770 by the German mathematician J.H. Lambert: <tp-math displaystyle value="
          \begin{array}{lll}
          \tan x &amp; = &amp; {\dfrac{x}{1-
          \dfrac{x^2}{3-
          \dfrac{x^2}{5-
          \dfrac{x^2}{ \ddots }}}}}
          \end{array}
          "></tp-math> where <tp-math value="x"></tp-math> is in radians. Declare a function <code>tan_cf(x, k)</code> that computes an approximation to the tangent function based on Lambert's formula. As in exercise <a href="../1.3.3.md#ex-1.37">1.37</a>, <code>k</code> specifies the number of terms to compute.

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
: `exercise-1-39.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-39.solution.js mode=raw}
    ```

    <span id="example-1.3.3-18"></span>
    
    
    
    ```javascript
    function tan_cf(x, k) {
        return cont_frac(i => i === 1 ? x : - x * x,  
                         i => 2 * i - 1,
                         k);
    }
    ```

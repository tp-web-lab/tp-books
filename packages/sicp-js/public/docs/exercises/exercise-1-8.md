---
math: latexmath
---

Title
: Exercise 1.8

Prompt
:
    Newton's method for cube roots is based on the fact that if <tp-math value="y"></tp-math> is an approximation to the cube root of <tp-math value="x"></tp-math>, then a better approximation is given by the value <tp-math displaystyle value="
          \begin{array}{lll}
          \dfrac{x/y^{2}+2y} {3}
          \end{array}
          "></tp-math> Use this formula to implement a cube-root function analogous to the square-root function. (In section <a href="../1.3.4.md">1.3.4</a> we will see how to implement Newton's method in general as an abstraction of these square-root and cube-root functions.)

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
: `exercise-1-8.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-8.solution.js mode=raw}
    ```

    <span id="example-1.1.7-15"></span>
    
    
    
    ```javascript
    function is_good_enough(guess, x) {
        return abs(cube(guess) - x) < 0.001;
    }
    function div3(x, y) {
         return (x + y) / 3;
    }
    function improve(guess, x) {
        return div3(x / (guess * guess), 2 * guess);
    }
    function cube_root(guess, x) {
        return is_good_enough(guess, x)
               ? guess
               : cube_root(improve(guess, x), x);
    }
    ```

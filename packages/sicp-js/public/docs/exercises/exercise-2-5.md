---
math: latexmath
---

Title
: Exercise 2.5

Prompt
:
    Show that we can represent pairs of nonnegative integers using only numbers and arithmetic operations if we represent the pair <tp-math value="a"></tp-math> and <tp-math value="b"></tp-math> as the integer that is the product <tp-math value="2^a 3^b"></tp-math>. Give the corresponding definitions of the functions<code>pair</code>,<code>head</code>, and <code>tail</code>.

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
: `exercise-2-5.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-5.solution.js mode=raw}
    ```

    <span id="example-2.1.3-4"></span>
    
    
    
    ```javascript
    function pair(a, b) {
        return fast_expt(2, a) * fast_expt(3, b);
    }
    function head(p) {
        return p % 2 === 0
               ? head(p / 2) + 1
               : 0;
    }
    function tail(p) {
        return p % 3 === 0 
               ? tail(p / 3) + 1
               : 0;
    }
    ```

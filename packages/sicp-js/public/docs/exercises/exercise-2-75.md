---
math: latexmath
---

Title
: Exercise 2.75

Prompt
:
    Implement the constructor <code>make_from_mag_ang</code> in message-passing style. This function should be analogous to the <code>make_from_real_imag</code>function given above.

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
: `exercise-2-75.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-75.solution.js mode=raw}
    ```

    <span id="example-2.4.3-19"></span>
    
    
    
    ```javascript
    function make_from_mag_ang(r, a) {
        function dispatch(op) {
            return op === "real_part"
                ? r * math_cos(a)
                : op === "imag_part"
                ? r * math_sin(a)
                : op === "magnitude"
                ? r
                : op === "angle"
                ? a
                : error(op, "unknown op -- make_from_real_imag");
        }
        return dispatch;
    }
    ```

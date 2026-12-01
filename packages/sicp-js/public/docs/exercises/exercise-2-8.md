---
math: latexmath
---

Title
: Exercise 2.8

Prompt
:
    Using reasoning analogous to Alyssa's, describe how the difference of two intervals may be computed. Define a corresponding subtraction function, called <code>sub_interval</code>.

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
: `exercise-2-8.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-8.solution.js mode=raw}
    ```

    <span id="example-2.1.4-6"></span>
    
    
    
    ```javascript
    function sub_interval(x, y) {
        return make_interval(lower_bound(x) - upper_bound(y),
                             upper_bound(x) - lower_bound(y));
    }
    ```

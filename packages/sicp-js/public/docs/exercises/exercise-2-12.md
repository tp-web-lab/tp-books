---
math: latexmath
---

Title
: Exercise 2.12

Prompt
:
    Define a constructor <code>make_center_percent</code> that takes a center and a percentage tolerance and produces the desired interval. You must also define a selector <code>percent</code> that produces the percentage tolerance for a given interval. The <code>center</code> selector is the same as the one shown above.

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
: `exercise-2-12.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-12.solution.js mode=raw}
    ```

    <span id="example-2.1.4-10"></span>
    
    
    
    ```javascript
    function make_center_percent(center, percent) {
        const width = center * (percent / 100);
        return make_center_width(center, width);
    }
    function percent(i) {
        return (width(i) / center(i)) * 100;
    }
    ```

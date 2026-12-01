---
math: latexmath
---

Title
: Exercise 1.2

Prompt
:
    Translate the following expression into JavaScript <tp-math value="\begin{array}{l}
          \quad~~\dfrac{5+4+\left(2-\left(3-(6+\frac{4}{5})\right)\right)}{3 (6-2) (2-7)}
          \end{array}"></tp-math>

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
: `exercise-1-2.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-2.solution.js mode=raw}
    ```

    <span id="example-1.1.6-19"></span>
    
    
    
    ```javascript
    (5 + 4 + (2 - (3 - (6 + 4 / 5)))) 
    /
    (3 * (6 - 2) * (2 - 7));
    ```

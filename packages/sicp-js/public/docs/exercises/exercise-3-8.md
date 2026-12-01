---
math: latexmath
---

Title
: Exercise 3.8

Prompt
:
    When we defined the evaluation model in section <a href="../1.1.3.md">1.1.3</a>, we said that the first step in evaluating an expression is to evaluate its subexpressions. But we never specified the order in which the subexpressions should be evaluated (e.g., left to right or right to left). When we introduce assignment, the order in which the operands of an operator combination are evaluated can make a difference to the result. Define a simple function<code>f</code> such that evaluating <code>f(0) + f(1)</code> will return 0 if the operands of <code>+</code> are evaluated from left to right but will return 1 if the operands are evaluated from right to left.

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
: `exercise-3-8.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-3-8.solution.js mode=raw}
    ```

    <span id="example-3.1.3-27"></span>
    
    
    
    ```javascript
    let v = -0.5;
    function f(x) {
        v = x + v;
        return v;
    }
    ```

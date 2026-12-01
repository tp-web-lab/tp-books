---
math: latexmath
---

Title
: Exercise 2.4

Prompt
:
    Here is an alternative functional representation of pairs. For this representation, verify that <code>head(pair(x, y))</code> yields <code>x</code> for any objects <code>x</code> and <code>y</code>. 
    
    <span id="example-2.1.3-2"></span>
    
    
    
    ```javascript
    function pair(x, y) {
        return m => m(x, y);
    }
    function head(z) {
        return z((p, q) => p);
    }
    ```
    
     What is the corresponding definition of <code>tail</code>? (Hint: To verify that this works, make use of the substitution model of section <a href="../1.1.5.md">1.1.5</a>.)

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
: `exercise-2-4.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-4.solution.js mode=raw}
    ```

    <span id="example-2.1.3-3"></span>
    
    
    
    ```javascript
    function tail(z) {
        return z((p, q) => q);
    }
    ```

---
math: latexmath
---

Title
: Exercise 1.41

Prompt
:
    Declare a function<code>double</code> that takes a function of one argument as argument and returns a function that applies the original function twice. For example, if <code>inc</code> is a function that adds 1 to its argument, then <code>double(inc)</code> should be a function that adds 2. What value is returned by 
    
    <span id="example-1.3.4-15"></span>
    
    
    
    ```javascript
    double(double(double))(inc)(5);
    ```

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
: `exercise-1-41.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-41.solution.js mode=raw}
    ```

    <span id="example-1.3.4-16"></span>
    
    
    
    ```javascript
    function double(f) {
        return x => f(f(x));
    }
    ```

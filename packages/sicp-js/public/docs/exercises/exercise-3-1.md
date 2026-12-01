---
math: latexmath
---

Title
: Exercise 3.1

Prompt
:
    An <em>accumulator</em> is a function that is called repeatedly with a single numeric argument and accumulates its arguments into a sum. Each time it is called, it returns the currently accumulated sum. Write a function<code>make_accumulator</code> that generates accumulators, each maintaining an independent sum. The input to <code>make_accumulator</code> should specify the initial value of the sum; for example 
    
    <span id="example-3.1.1-21"></span>
    
    
    
    ```javascript
    const a = make_accumulator(5);
    ```
    
    
    
    <span id="example-3.1.1-22"></span>
    
    
    
    ```javascript
    a(10);
    ```
    
    
    
    ```text
    15
    ```
    
    
    
    <span id="example-3.1.1-23"></span>
    
    
    
    ```javascript
    a(10);
    ```
    
    
    
    ```text
    25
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
: `exercise-3-1.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-3-1.solution.js mode=raw}
    ```

    <span id="example-3.1.1-24"></span>
    
    
    
    ```javascript
    function make_accumulator(current) {
        function add(arg) {
            current = current + arg;
            return current;
        }
        return add;
    }
    ```

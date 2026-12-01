---
math: latexmath
---

Title
: Exercise 3.2

Prompt
:
    In software-testing applications, it is useful to be able to count the number of times a given function is called during the course of a computation. Write a function<code>make_monitored</code> that takes as input a function,<code>f</code>, that itself takes one input. The result returned by <code>make_monitored</code> is a third function, say <code>mf</code>, that keeps track of the number of times it has been called by maintaining an internal counter. If the input to <code>mf</code> is the string <code>&quot;how many calls&quot;</code>, then <code>mf</code> returns the value of the counter. If the input is the string <code>&quot;reset count&quot;</code>, then <code>mf</code> resets the counter to zero. For any other input, <code>mf</code> returns the result of calling <code>f</code> on that input and increments the counter. For instance, we could make a monitored version of the <code>sqrt</code>function:
    
    <span id="example-3.1.1-25"></span>
    
    
    
    ```javascript
    const s = make_monitored(math_sqrt);
    ```
    
    
    
    <span id="example-3.1.1-26"></span>
    
    
    
    ```javascript
    s(100);
    ```
    
    
    
    ```text
    10
    ```
    
    
    
    <span id="example-3.1.1-27"></span>
    
    
    
    ```javascript
    s("how many calls");
    ```
    
    
    
    ```text
    1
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
: `exercise-3-2.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-3-2.solution.js mode=raw}
    ```

    <span id="example-3.1.1-28"></span>
    
    
    
    ```javascript
    const s = make_monitored(math_sqrt);
    s(100);
    display(s("how many calls"));
    s(5);
    display(s("how many calls"));
    ```
    
    
    
    <span id="example-3.1.1-29"></span>
    
    
    
    ```javascript
    function make_monitored(f) {
        let counter = 0; //initialized to 0
        function mf(cmd) {
            if (cmd === "how many calls") {
                return counter;
            } else if (cmd === "reset count") {
                counter = 0;
                return counter;
            } else {
                counter = counter + 1;
                return f(cmd);
            }
        }
        return mf;
    }
    ```

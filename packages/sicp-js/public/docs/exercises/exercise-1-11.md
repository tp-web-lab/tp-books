---
math: latexmath
---

Title
: Exercise 1.11

Prompt
:
    A function <tp-math value="f"></tp-math> is defined by the rules <tp-math value="f(n)=n"></tp-math> if <tp-math value="n &lt; 3"></tp-math> and <tp-math value="f(n)={f(n-1)}+2f(n-2)+3f(n-3)"></tp-math> if <tp-math value="n\ge 3"></tp-math>. Write a JavaScript function that computes <tp-math value="f"></tp-math> by means of a recursive process. Write a function that computes <tp-math value="f"></tp-math> by means of an iterative process.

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
: `exercise-1-11.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-11.solution.js mode=raw}
    ```

    <span id="example-1.2.2-5"></span>
    
    
    
    ```javascript
    // iterative function
    function f_iterative(n) {
        return n < 3
               ? n
               : f_iterative_impl(2, 1, 0, n - 2);
    }
    function f_iterative_impl(a, b, c, count) {
        return count === 0
               ? a
               : f_iterative_impl(a + 2 * b + 3 * c, a, b, count - 1);
    }
    ```
    
    
    
    <span id="example-1.2.2-6"></span>
    
    
    
    ```javascript
    //recursive function
    function f_recursive(n) {
        return n < 3
               ? n
               : f_recursive(n - 1) +
    	     2 * f_recursive(n - 2) +
    	     3 * f_recursive(n - 3);
    }
    ```

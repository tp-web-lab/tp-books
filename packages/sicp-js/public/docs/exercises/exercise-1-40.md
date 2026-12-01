---
math: latexmath
---

Title
: Exercise 1.40

Prompt
:
    Declare a function<code>cubic</code> that can be used together with the <code>newtons_method</code>function in expressions of the form 
    
    <span id="example-1.3.4-13"></span>
    
    
    
    ```javascript
    newtons_method(cubic(a, b, c), 1)
    ```
    
     to approximate zeros of the cubic <tp-math value="x^3 +ax^2 +bx +c"></tp-math>.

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
: `exercise-1-40.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-40.solution.js mode=raw}
    ```

    <span id="example-1.3.4-14"></span>
    
    
    
    ```javascript
    function cubic(a, b, c) {
        return x => cube(x) + a * square(x) + b * x + c;
    }
    ```

---
math: latexmath
---

Title
: Exercise 1.42

Prompt
:
    Let <tp-math value="f"></tp-math> and <tp-math value="g"></tp-math> be two one-argument functions. The <em>composition</em><tp-math value="f"></tp-math> after <tp-math value="g"></tp-math> is defined to be the function <tp-math value="x\mapsto f(g(x))"></tp-math>. Declare a function<code>compose</code> that implements composition. For example, if <code>inc</code> is a function that adds 1 to its argument, 
    
    <span id="example-1.3.4-17"></span>
    
    
    
    ```javascript
    compose(square, inc)(6);
    ```
    
    
    
    ```text
    49
    ```
    
    returns 49.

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
: `exercise-1-42.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-42.solution.js mode=raw}
    ```

    <span id="example-1.3.4-18"></span>
    
    
    
    ```javascript
    function compose(f, g) {
        return x => f(g(x));
    }
    ```

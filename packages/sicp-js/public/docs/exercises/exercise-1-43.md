---
math: latexmath
---

Title
: Exercise 1.43

Prompt
:
    If <tp-math value="f"></tp-math> is a numerical function and <tp-math value="n"></tp-math> is a positive integer, then we can form the <tp-math value="n"></tp-math>th repeated application of <tp-math value="f"></tp-math>, which is defined to be the function whose value at <tp-math value="x"></tp-math> is <tp-math value="f(f(\ldots(f(x))\ldots))"></tp-math>. For example, if <tp-math value="f"></tp-math> is the function <tp-math value="x \mapsto x+1"></tp-math>, then the <tp-math value="n"></tp-math>th repeated application of <tp-math value="f"></tp-math> is the function <tp-math value="x \mapsto x+n"></tp-math>. If <tp-math value="f"></tp-math> is the operation of squaring a number, then the <tp-math value="n"></tp-math>th repeated application of <tp-math value="f"></tp-math> is the function that raises its argument to the <tp-math value="2^n"></tp-math>th power. Write a function that takes as inputs a function that computes <tp-math value="f"></tp-math> and a positive integer <tp-math value="n"></tp-math> and returns the function that computes the <tp-math value="n"></tp-math>th repeated application of <tp-math value="f"></tp-math>. Your function should be able to be used as follows: 
    
    <span id="example-1.3.4-19"></span>
    
    
    
    ```javascript
    repeated(square, 2)(5);
    ```
    
    
    
    ```text
    625
    ```
    
     Hint: You may find it convenient to use <code>compose</code> from exercise <a href="../1.3.4.md#ex-1.42">1.42</a>.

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
: `exercise-1-43.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-43.solution.js mode=raw}
    ```

    <span id="example-1.3.4-20"></span>
    
    
    
    ```javascript
    function repeated(f, n) {
        return n === 0
               ? x => x
               : compose(f, repeated(f, n - 1));
    }
    ```

---
math: latexmath
---

Title
: Exercise 1.16

Prompt
:
    Design a function that evolves an iterative exponentiation process that uses successive squaring and uses a logarithmic number of steps, as does <code>fast_expt</code>. (Hint: Using the observation that <tp-math value="(b^{n/2})^2 =(b^2)^{n/2}"></tp-math>, keep, along with the exponent <tp-math value="n"></tp-math> and the base <tp-math value="b"></tp-math>, an additional state variable <tp-math value="a"></tp-math>, and define the state transformation in such a way that the product <tp-math value="a b^n"></tp-math> is unchanged from state to state. At the beginning of the process <tp-math value="a"></tp-math> is taken to be 1, and the answer is given by the value of <tp-math value="a"></tp-math> at the end of the process. In general, the technique of defining an <em>invariant quantity</em> that remains unchanged from state to state is a powerful way to think about the design of iterative algorithms.)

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
: `exercise-1-16.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-16.solution.js mode=raw}
    ```

    <span id="example-1.2.4-5"></span>
    
    
    
    ```javascript
    function fast_expt_iter(a, b, n){
        return n === 0
               ? a
               : is_even(n)
               ? fast_expt_iter(a, b * b, n / 2)
               : fast_expt_iter(a * b, b, n - 1);
    }
    function fast_expt(b, n){
        return fast_expt_iter(1, b, n);
    }
    ```

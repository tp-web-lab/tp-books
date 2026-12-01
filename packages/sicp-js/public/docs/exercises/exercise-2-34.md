---
math: latexmath
---

Title
: Exercise 2.34

Prompt
:
    Evaluating a polynomial in <tp-math value="x"></tp-math> at a given value of <tp-math value="x"></tp-math> can be formulated as an accumulation. We evaluate the polynomial <tp-math displaystyle value=" a_{n} x^n +a_{n-1}x^{n-1}+\cdots + a_{1} x+a_{0} "></tp-math> using a well-known algorithm called <em>Horner's rule</em>, which structures the computation as <tp-math displaystyle value=" \left(\cdots (a_{n}  x+a_{n-1})x+\cdots +a_{1}\right) x+a_{0} "></tp-math> In other words, we start with <tp-math value="a_{n}"></tp-math>, multiply by <tp-math value="x"></tp-math>, add <tp-math value="a_{n-1}"></tp-math>, multiply by <tp-math value="x"></tp-math>, and so on, until we reach <tp-math value="a_{0}"></tp-math>.<tp-ref href="^note-2.2.3-3"></tp-ref> Fill in the following template to produce a function that evaluates a polynomial using Horner's rule. Assume that the coefficients of the polynomial are arranged in a sequence, from <tp-math value="a_{0}"></tp-math> through <tp-math value="a_{n}"></tp-math>. 
    
    <p></p><p>function horner_eval(x, coefficient_sequence) {</p><p>    return accumulate((this_coeff, higher_terms) =&gt; <tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>,</p><p>                      0, </p><p>                      coefficient_sequence);</p><p>}</p>
    
     For example, to compute <tp-math value="1+3x+5x^3+x^5"></tp-math> at <tp-math value="x=2"></tp-math> you would evaluate 
    
    <span id="example-2.2.3-22"></span>
    
    
    
    ```javascript
    horner_eval(2, list(1, 3, 0, 5, 0, 1));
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
: `exercise-2-34.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-34.solution.js mode=raw}
    ```

    <span id="example-2.2.3-23"></span>
    
    
    
    ```javascript
    function horner_eval(x, coefficient_sequence) {
        return accumulate((this_coeff, higher_terms) => 
                          x * higher_terms + this_coeff,
                          0, 
                          coefficient_sequence);
    }
    ```

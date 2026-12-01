---
math: latexmath
---

Title
: Exercise 1.29

Prompt
:
    Simpson's Rule is a more accurate method of numerical integration than the method illustrated above. Using Simpson's Rule, the integral of a function <tp-math value="f"></tp-math> between <tp-math value="a"></tp-math> and <tp-math value="b"></tp-math> is approximated as <tp-math displaystyle value="
          \frac{h}{3}[ y_0 +4y_1 +2y_2 +4y_3 +2y_4 +\cdots+2y_{n-2}
          +4y_{n-1}+y_n ]
          "></tp-math> where <tp-math value="h=(b-a)/n"></tp-math>, for some even integer <tp-math value="n"></tp-math>, and <tp-math value="y_k =f(a+kh)"></tp-math>. (Increasing <tp-math value="n"></tp-math> increases the accuracy of the approximation.) Declare a function that takes as arguments <tp-math value="f"></tp-math>, <tp-math value="a"></tp-math>, <tp-math value="b"></tp-math>, and <tp-math value="n"></tp-math> and returns the value of the integral, computed using Simpson's Rule. Use your function to integrate <code>cube</code> between 0 and 1 (with <tp-math value="n=100"></tp-math> and <tp-math value="n=1000"></tp-math>), and compare the results to those of the <code>integral</code>function shown above.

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
: `exercise-1-29.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-29.solution.js mode=raw}
    ```

    <span id="example-1.3.1-15"></span>
    
    
    
    ```javascript
    function inc(k) {
        return k + 1;
    }
    function simpsons_rule_integral(f, a, b, n) {
        function helper(h) {
            function y(k) { 
                return f((k * h) + a);
            }
    	function term(k) {
                return k === 0 || k === n
                       ? y(k)
                       : k % 2 === 0
                         ? 2 * y(k)
                         : 4 * y(k);
            }
            return sum(term, 0, inc, n) * (h / 3);
        }
        return helper((b - a) / n);
    }
    ```

---
math: latexmath
---

Title
: Exercise 2.1

Prompt
:
    Define a better version of <code>make_rat</code> that handles both positive and negative arguments. The function <code>make_rat</code> should normalize the sign so that if the rational number is positive, both the numerator and denominator are positive, and if the rational number is negative, only the numerator is negative.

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
: `exercise-2-1.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-1.solution.js mode=raw}
    ```

    <span id="example-2.1.1-17"></span>
    
    
    
    ```javascript
    function sign(x) {
        return x < 0 
               ? -1
    	   : x > 0
    	     ? 1
    	     : 0;
    }
    function make_rat(n, d) {
        const g = gcd(n, d);
        return pair(sign(n) * sign(d) * abs(n / g), 
                    abs(d / g));
    }
    ```

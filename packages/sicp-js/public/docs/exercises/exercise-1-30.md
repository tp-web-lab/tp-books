---
math: latexmath
---

Title
: Exercise 1.30

Prompt
:
    The <code>sum</code>function above generates a linear recursion. The function can be rewritten so that the sum is performed iteratively. Show how to do this by filling in the missing expressions in the following declaration:
    
    <p></p><p>function sum(term, a, next, b) {</p><p>    function iter(a, result) {</p><p>        return <tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math></p><p>               ? <tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math></p><p>               : iter(<tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>, <tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>);</p><p>    }</p><p>    return iter(<tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>, <tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>);</p><p>}</p>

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
: `exercise-1-30.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-30.solution.js mode=raw}
    ```

    <span id="example-1.3.1-16"></span>
    
    
    
    ```javascript
    function sum(term, a, next, b) {
        function iter(a, result) {
            return a > b
                   ? result
                   : iter(next(a), result + term(a));
        }
        return iter(a, 0);
    }
    ```

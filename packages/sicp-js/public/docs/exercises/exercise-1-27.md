---
math: latexmath
---

Title
: Exercise 1.27

Prompt
:
    Demonstrate that the Carmichael numbers listed in footnote <a href="../1.2.6.md#footnote-4">4</a> really do fool the Fermat test. That is, write a function that takes an integer <tp-math value="n"></tp-math> and tests whether <tp-math value="a^n"></tp-math> is congruent to <tp-math value="a"></tp-math> modulo <tp-math value="n"></tp-math> for every <tp-math value="a &lt; n"></tp-math>, and try your function on the given Carmichael numbers.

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
: `exercise-1-27.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-27.solution.js mode=raw}
    ```

    <span id="example-1.2.6-14"></span>
    
    
    
    ```javascript
    function carmichael(n) {
        function expmod(base, exp, m) {
            return exp === 0
                   ? 1
                   : is_even(exp)
                   ? square(expmod(base, exp / 2, m)) % m
                   : (base * expmod(base, exp - 1, m)) % m;
        }
        function fermat_test(n, a) {
            return expmod(a, n, n) === a;
        }
        function iter(n, i) {
            return i === n
                   ? true
                   : fermat_test(n, i)
                   ? iter(n, i + 1)
                   : false;
        }
        return iter(n, 2);
    }
    ```

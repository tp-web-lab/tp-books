---
math: latexmath
---

Title
: Exercise 2.40

Prompt
:
    Write a function<code>unique_pairs</code> that, given an integer <tp-math value="n"></tp-math>, generates the sequence of pairs <tp-math value="(i, j)"></tp-math> with <tp-math value="1\leq j &lt; i\leq n"></tp-math>. Use <code>unique_pairs</code> to simplify the definition of <code>prime_sum_pairs</code> given above.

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
: `exercise-2-40.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-40.solution.js mode=raw}
    ```

    <span id="example-2.2.3-51"></span>
    
    
    
    ```javascript
    function unique_pairs(n) {
        return flatmap(i => map(j => list(i, j), 
                                enumerate_interval(1, i - 1)), 
                       enumerate_interval(1, n));
    }
    function prime_sum_pairs(n) {
        return map(make_pair_sum, 
                   filter(is_prime_sum, 
                          unique_pairs(n)));
    }
    ```

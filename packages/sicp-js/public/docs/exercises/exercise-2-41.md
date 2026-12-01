---
math: latexmath
---

Title
: Exercise 2.41

Prompt
:
    Write a function to find all ordered triples of distinct positive integers <tp-math value="i"></tp-math>, <tp-math value="j"></tp-math>, and <tp-math value="k"></tp-math> less than or equal to a given integer <tp-math value="n"></tp-math> that sum to a given integer <tp-math value="s"></tp-math>.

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
: `exercise-2-41.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-41.solution.js mode=raw}
    ```

    <span id="example-2.2.3-52"></span>
    
    
    
    ```javascript
    function unique_triples(n) {
        return flatmap(i => flatmap(j => map(k => list(i, j, k),
                                             enumerate_interval(1, j - 1)),
                                    enumerate_interval(1, i - 1)),
                       enumerate_interval(1, n));
    }
    function plus(x, y) {
        return x + y;
    }
    function triples_that_sum_to(s, n) {
        return filter(items => accumulate(plus, 0, items) === s,
                      unique_triples(n));
    }
    ```

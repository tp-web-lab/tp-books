---
math: latexmath
---

Title
: Exercise 3.18

Prompt
:
    Write a function that examines a list and determines whether it contains a cycle, that is, whether a program that tried to find the end of the list by taking successive <code>tail</code>s would go into an infinite loop. Exercise <a href="../3.3.1.md#ex-3.13">3.13</a> constructed such lists.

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
: `exercise-3-18.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-3-18.solution.js mode=raw}
    ```

    <span id="example-3.3.1-30"></span>
    
    
    
    ```javascript
    // solution provided by GitHub user clean99
    
    function contains_cycle(x) {
        let counted_pairs = null;
        function is_counted_pair(counted_pairs, x) {
            return is_null(counted_pairs)
                   ? false
                   : head(counted_pairs) === x
                   ? true
                   : is_counted_pair(tail(counted_pairs), x);
        }
        function detect_cycle(x) {
            if (is_null(x)) {
                return false;
            } else if (is_counted_pair(counted_pairs, x)) {
                return true;
            } else {
                counted_pairs = pair(x, counted_pairs);
                return detect_cycle(tail(x));
            }
        }
        return detect_cycle(x);
    }
    ```

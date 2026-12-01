---
math: latexmath
---

Title
: Exercise 3.17

Prompt
:
    Devise a correct version of the <code>count_pairs</code>function of exercise <a href="../3.3.1.md#ex-3.16">3.16</a> that returns the number of distinct pairs in any structure. (Hint: Traverse the structure, maintaining an auxiliary data structure that is used to keep track of which pairs have already been counted.)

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
: `exercise-3-17.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-3-17.solution.js mode=raw}
    ```

    <span id="example-3.3.1-29"></span>
    
    
    
    ```javascript
    // solution provided by GitHub user clean99
    	  
    function count_pairs(x) {
        let counted_pairs = null;
        function is_counted_pair(current_counted_pairs, x) {
            return is_null(current_counted_pairs)
                   ? false
                   : head(current_counted_pairs) === x
                   ? true
                   : is_counted_pair(tail(current_counted_pairs), x);
        }
        function count(x) {
            if(! is_pair(x) || is_counted_pair(counted_pairs, x)) {
                return 0;
            } else {
                counted_pairs = pair(x, counted_pairs);
                return count(head(x)) +
                       count(tail(x)) +
                       1;
            }
        }
        return count(x);
    }
    ```

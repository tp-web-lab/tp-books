---
math: latexmath
---

Title
: Exercise 2.61

Prompt
:
    Give an implementation of <code>adjoin_set</code> using the ordered representation. By analogy with <code>is_element_of_set</code> show how to take advantage of the ordering to produce a function that requires on the average about half as many steps as with the unordered representation.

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
: `exercise-2-61.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-61.solution.js mode=raw}
    ```

    <span id="example-2.3.3-6"></span>
    
    
    
    ```javascript
    function adjoin_set(x, set) {
        return is_null(set)
               ? list(x)
               : x === head(set) 
               ? set
               : x < head(set)
               ? pair(x, set)
               : pair(head(set), 
                      adjoin_set(x, tail(set)));
    }
    ```

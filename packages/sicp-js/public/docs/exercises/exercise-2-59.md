---
math: latexmath
---

Title
: Exercise 2.59

Prompt
:
    Implement the <code>union_set</code> operation for the unordered-list representation of sets.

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
: `exercise-2-59.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-59.solution.js mode=raw}
    ```

    <span id="example-2.3.3-4"></span>
    
    
    
    ```javascript
    function union_set(set1, set2) {
        return is_null(set1)
               ? set2
               : adjoin_set(head(set1), 
                            union_set(tail(set1), set2));
    }
    ```

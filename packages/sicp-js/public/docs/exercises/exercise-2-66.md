---
math: latexmath
---

Title
: Exercise 2.66

Prompt
:
    Implement the <code>lookup</code>function for the case where the set of records is structured as a binary tree, ordered by the numerical values of the keys.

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
: `exercise-2-66.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-66.solution.js mode=raw}
    ```

    <span id="example-2.3.3-16"></span>
    
    
    
    ```javascript
    function lookup(given_key, tree_of_records) {
        if (is_null(tree_of_records)) {
            return null;
        } else {
            const this_entry = entry(tree_of_records);
            const this_key = key(this_entry);
            return given_key === this_key 
                   ? this_entry
                   : given_key < this_key
                   ? lookup(given_key, 
                            left_branch(tree_of_records))
                   : lookup(given_key, 
                            right_branch(tree_of_records));
        }
    }
    ```

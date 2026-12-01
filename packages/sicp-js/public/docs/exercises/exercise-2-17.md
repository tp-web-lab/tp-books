---
math: latexmath
---

Title
: Exercise 2.17

Prompt
:
    Define a function<code>last_pair</code> that returns the list that contains only the last element of a given (nonempty) list: 
    
    <span id="example-2.2.1-19"></span>
    
    
    
    ```javascript
    last_pair(list(23, 72, 149, 34));
    ```
    
    
    
    ```text
    list(34)
    ```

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
: `exercise-2-17.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-17.solution.js mode=raw}
    ```

    <span id="example-2.2.1-20"></span>
    
    
    
    ```javascript
    function last_pair(items) {
        return is_null(tail(items))
               ? items
               : last_pair(tail(items));
    }
    ```

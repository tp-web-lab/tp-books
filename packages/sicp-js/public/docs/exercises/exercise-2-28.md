---
math: latexmath
---

Title
: Exercise 2.28

Prompt
:
    Write a function<code>fringe</code> that takes as argument a tree (represented as a list) and returns a list whose elements are all the leaves of the tree arranged in left-to-right order. For example, 
    
    <span id="example-2.2.2-26"></span>
    
    
    
    ```javascript
    const x = list(list(1, 2), list(3, 4));
    ```
    
    
    
    <span id="example-2.2.2-27"></span>
    
    
    
    ```javascript
    fringe(x);
    ```
    
    
    
    ```text
    list(1, 2, 3, 4)
    ```
    
    
    
    <span id="example-2.2.2-28"></span>
    
    
    
    ```javascript
    fringe(list(x, x));
    ```
    
    
    
    ```text
    list(1, 2, 3, 4, 1, 2, 3, 4)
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
: `exercise-2-28.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-28.solution.js mode=raw}
    ```

    <span id="example-2.2.2-29"></span>
    
    
    
    ```javascript
    function fringe(x) {
        return is_null(x)
               ? null
               : is_pair(x)
               ? append(fringe(head(x)), fringe(tail(x)))
               : list(x);
    }
    ```

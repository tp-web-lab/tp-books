---
math: latexmath
---

Title
: Exercise 2.26

Prompt
:
    Suppose we define <code>x</code> and <code>y</code> to be two lists: 
    
    <span id="example-2.2.2-14"></span>
    
    
    
    ```javascript
    const x = list(1, 2, 3);
    
    const y = list(4, 5, 6);
    ```
    
     What is the result of evaluating each of the following expressions, in box notation and list notation? 
    
    <span id="example-2.2.2-15"></span>
    
    
    
    ```javascript
    append(x, y)
    ```
    
    
    
    <span id="example-2.2.2-16"></span>
    
    
    
    ```javascript
    pair(x, y)
    ```
    
    
    
    <span id="example-2.2.2-17"></span>
    
    
    
    ```javascript
    list(x, y)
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
: `exercise-2-26.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-26.solution.js mode=raw}
    ```

    <ol><li>
    
    <span id="example-2.2.2-18"></span>
    
    
    
    ```javascript
    [1, [2, [3, [4, [5, [6, null]]]]]]
    ```
    
    </li><li>
    
    <span id="example-2.2.2-19"></span>
    
    
    
    ```javascript
    [[1, [2, [3, null]]], [4, [5, [6, null]]]]
    ```
    
    </li><li>
    
    <span id="example-2.2.2-20"></span>
    
    
    
    ```javascript
    [[1, [2, [3, null]]], [[4, [5, [6, null]]], null]]
    ```
    
    </li></ol>

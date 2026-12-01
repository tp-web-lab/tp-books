---
math: latexmath
---

Title
: Exercise 2.53

Prompt
:
    What is the result of evaluating each of the following expressions, in box notation and list notation? 
    
    <span id="example-2.3.1-8"></span>
    
    
    
    ```javascript
    list("a", "b", "c")
    ```
    
    
    
    <span id="example-2.3.1-9"></span>
    
    
    
    ```javascript
    list(list("george"))
    ```
    
    
    
    <span id="example-2.3.1-10"></span>
    
    
    
    ```javascript
    tail(list(list("x1", "x2"), list("y1", "y2")))
    ```
    
    
    
    <span id="example-2.3.1-11"></span>
    
    
    
    ```javascript
    tail(head(list(list("x1", "x2"), list("y1", "y2"))))
    ```
    
    
    
    <span id="example-2.3.1-12"></span>
    
    
    
    ```javascript
    member("red", list("blue", "shoes", "yellow", "socks"))
    ```
    
    
    
    <span id="example-2.3.1-13"></span>
    
    
    
    ```javascript
    member("red", list("red", "shoes", "blue", "socks"))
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
: `exercise-2-53.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-53.solution.js mode=raw}
    ```

    <span id="example-2.3.1-14"></span>
    
    
    
    ```javascript
    ["a", ["b", ["c", null]]]
    ```
    
    
    
    <span id="example-2.3.1-15"></span>
    
    
    
    ```javascript
    [["george", null], null]
    ```
    
    
    
    <span id="example-2.3.1-16"></span>
    
    
    
    ```javascript
    [["y1", ["y2", null]], null]
    ```
    
    
    
    <span id="example-2.3.1-17"></span>
    
    
    
    ```javascript
    ["x2", null]
    ```
    
    
    
    <span id="example-2.3.1-18"></span>
    
    
    
    ```javascript
    null
    ```
    
    
    
    <span id="example-2.3.1-19"></span>
    
    
    
    ```javascript
    ["red", ["shoes", ["blue", ["socks", null]]]]
    ```

---
math: latexmath
---

Title
: Exercise 2.27

Prompt
:
    Modify your <code>reverse</code>function of exercise <a href="../2.2.1.md#ex-2.18">2.18</a> to produce a <code>deep_reverse</code>function that takes a list as argument and returns as its value the list with its elements reversed and with all sublists deep-reversed as well. For example, 
    
    <span id="example-2.2.2-21"></span>
    
    
    
    ```javascript
    const x = list(list(1, 2), list(3, 4));
    ```
    
    
    
    <span id="example-2.2.2-22"></span>
    
    
    
    ```javascript
    x;
    ```
    
    
    
    ```text
    list(list(1, 2), list(3, 4))
    ```
    
    
    
    <span id="example-2.2.2-23"></span>
    
    
    
    ```javascript
    reverse(x);
    ```
    
    
    
    ```text
    list(list(3, 4), list(1, 2))
    ```
    
    
    
    <span id="example-2.2.2-24"></span>
    
    
    
    ```javascript
    deep_reverse(x);
    ```
    
    
    
    ```text
    list(list(4, 3), list(2, 1))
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
: `exercise-2-27.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-27.solution.js mode=raw}
    ```

    <span id="example-2.2.2-25"></span>
    
    
    
    ```javascript
    function deep_reverse(items){
        return is_null(items)
               ? null
               : is_pair(items)
               ? append(deep_reverse(tail(items)), 
                        pair(deep_reverse(head(items)), 
                             null))
               : items;
    }
    ```

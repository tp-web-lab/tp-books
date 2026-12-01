---
math: latexmath
---

Title
: Exercise 2.30

Prompt
:
    Declare a function<code>square_tree</code> analogous to the <code>square_list</code>function of exercise <a href="../2.2.1.md#ex-2.21">2.21</a>. That is, <code>square_tree</code> should behave as follows: 
    
    <span id="example-2.2.2-40"></span>
    
    
    
    ```javascript
    square_tree(list(1,
                     list(2, list(3, 4), 5), 
                     list(6, 7)));
    ```
    
    
    
    ```text
    list(1, list(4, list(9, 16), 25), list(36, 49)))
    ```
    
    Declare <code>square_tree</code> both directly (i.e., without using any higher-order functions) and also by using <code>map</code> and recursion.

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
: `exercise-2-30.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-30.solution.js mode=raw}
    ```

    Directly: 
    
    <span id="example-2.2.2-41"></span>
    
    
    
    ```javascript
    function square_tree(tree) {
        return is_null(tree)
               ? null
               : ! is_pair(tree)
               ? square(tree)
               : pair(square_tree(head(tree)),
                      square_tree(tail(tree)));
    }
    ```
    
    
    
    ```text
    [1, [[4, [[9, [16, null]], [25, null]]], [[36, [49, null]], null]]]
    ```
    
     The version using <code>map</code>: 
    
    <span id="example-2.2.2-42"></span>
    
    
    
    ```javascript
    function square_tree(tree) {
        return map(sub_tree => ! is_pair(sub_tree)
                               ? square(sub_tree)
                               : square_tree(sub_tree),
                   tree);
    }
    ```
    
    
    
    ```text
    [1, [[4, [[9, [16, null]], [25, null]]], [[36, [49, null]], null]]]
    ```

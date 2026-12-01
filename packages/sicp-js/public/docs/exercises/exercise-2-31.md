---
math: latexmath
---

Title
: Exercise 2.31

Prompt
:
    Abstract your answer to exercise <a href="../2.2.2.md#ex-2.30">2.30</a> to produce a function<code>tree_map</code> with the property that <code>square_tree</code> could be declared as 
    
    <span id="example-2.2.2-43"></span>
    
    
    
    ```javascript
    function square_tree(tree) { return tree_map(square, tree); }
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
: `exercise-2-31.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-31.solution.js mode=raw}
    ```

    <span id="example-2.2.2-44"></span>
    
    
    
    ```javascript
    function tree_map(f, tree) {
        return map(sub_tree => is_null(sub_tree)
                               ? null
                               : is_pair(sub_tree)
                               ? tree_map(f, sub_tree)
                               : f(sub_tree),
                   tree);
    }
    ```
    
    
    
    ```text
    [1, [[4, [[9, [16, null]], [25, null]]], [[36, [49, null]], null]]]
    ```

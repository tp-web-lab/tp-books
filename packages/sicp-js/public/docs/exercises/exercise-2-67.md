---
math: latexmath
---

Title
: Exercise 2.67

Prompt
:
    Declare an encoding tree and a sample message: 
    
    <span id="example-2.3.4-8"></span>
    
    
    
    ```javascript
    const sample_tree = make_code_tree(make_leaf("A", 4),
                                       make_code_tree(make_leaf("B", 2),
                                                      make_code_tree(
                                                          make_leaf("D", 1),
                                                          make_leaf("C", 1))));
    const sample_message = list(0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1, 1, 0);
    ```
    
     Use the <code>decode</code>function to decode the message, and give the result.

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
: `exercise-2-67.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-67.solution.js mode=raw}
    ```

    <span id="example-2.3.4-9"></span>
    
    
    
    ```javascript
    decode(sample_message, sample_tree);
    // should be: ["A", ["D", ["A", ["B", ["B", ["C", ["A", null]]]]]]]
    ```

---
math: latexmath
---

Title
: Exercise 2.47

Prompt
:
    Here are two possible constructors for frames: 
    
    <span id="example-2.2.4-18"></span>
    
    
    
    ```javascript
    function make_frame(origin, edge1, edge2) {
        return list(origin, edge1, edge2);
    }
    
    function make_frame(origin, edge1, edge2) {
        return pair(origin, pair(edge1, edge2));
    }
    ```
    
     For each constructor supply the appropriate selectors to produce an implementation for frames.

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
: `exercise-2-47.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-47.solution.js mode=raw}
    ```

    <ol><li>
    
    <span id="example-2.2.4-19"></span>
    
    
    
    ```javascript
    function make_frame(origin, edge1, edge2) {
        return list(origin, edge1, edge2);
    }
    function origin_frame(frame) {
        return list_ref(frame, 0);
    }
    function edge1_frame(frame) {
        return list_ref(frame, 1);
    }
    function edge2_frame(frame) {
        return list_ref(frame, 2);
    }
    ```
    
    </li><li>
    
    <span id="example-2.2.4-20"></span>
    
    
    
    ```javascript
    function make_frame(origin, edge1, edge2) {
        return pair(origin, pair(edge1, edge2));
    }
    function origin_frame(frame) {
        return head(frame);
    }
    function edge1_frame(frame) {
        return head(tail(frame));
    }
    function edge2_frame(frame) {
        return tail(tail(frame));
    }
    ```
    
    </li></ol>

---
math: latexmath
---

Title
: Exercise 2.50

Prompt
:
    Declare the transformation <code>flip_horiz</code>, which flips painters horizontally, and transformations that rotate painters counterclockwise by 180 degrees and 270 degrees.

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
: `exercise-2-50.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-50.solution.js mode=raw}
    ```

    <ol><li> The transformation <code>flip_horiz</code>: 
    
    <span id="example-2.2.4-32"></span>
    
    
    
    ```javascript
    function flip_horiz(painter) {
        return transform_painter(painter,
                   make_vect(1, 0),  // new origin
                   make_vect(0, 0),  // new end of edge1
                   make_vect(1, 1)); // new end of edge2
    }
    ```
    
    </li><li> The transformation <code>rotate180</code>: 
    
    <span id="example-2.2.4-33"></span>
    
    
    
    ```javascript
    function rotate180(painter) {
        return transform_painter(
                   painter, 
                   make_vect(1, 1),  // new origin
                   make_vect(0, 1),  // new end of edge1
                   make_vect(1, 0)); // new end of edge2
    }
    ```
    
    </li><li> The transformation <code>rotate270</code>: 
    
    <span id="example-2.2.4-34"></span>
    
    
    
    ```javascript
    function rotate270(painter) {
        return transform_painter(
                   painter, 
                   make_vect(0, 1),  // new origin
                   make_vect(0, 0),  // new end of edge1
                   make_vect(1, 0)); // new end of edge2
    }
    ```
    
    </li></ol>

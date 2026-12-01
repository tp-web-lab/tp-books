---
math: latexmath
---

Title
: Exercise 2.48

Prompt
:
    A directed line segment in the plane can be represented as a pair of vectors—the vector running from the origin to the start-point of the segment, and the vector running from the origin to the end-point of the segment. Use your vector representation from exercise <a href="../2.2.4.md#ex-2.46">2.46</a> to define a representation for segments with a constructor <code>make_segment</code> and selectors <code>start_segment</code> and <code>end_segment</code>.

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
: `exercise-2-48.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-48.solution.js mode=raw}
    ```

    <span id="example-2.2.4-22"></span>
    
    
    
    ```javascript
    function make_segment(v_start, v_end) {
        return pair(v_start, v_end);
    }
    function start_segment(v) {
        return head(v);
    }
    function end_segment(v) {
        return tail(v);
    }
    ```

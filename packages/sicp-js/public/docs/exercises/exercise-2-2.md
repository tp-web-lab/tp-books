---
math: latexmath
---

Title
: Exercise 2.2

Prompt
:
    Consider the problem of representing line segments in a plane. Each segment is represented as a pair of points: a starting point and an ending point. Declare a constructor <code>make_segment</code> and selectors <code>start_segment</code> and <code>end_segment</code> that define the representation of segments in terms of points. Furthermore, a point can be represented as a pair of numbers: the <tp-math value="x"></tp-math> coordinate and the <tp-math value="y"></tp-math> coordinate. Accordingly, specify a constructor <code>make_point</code> and selectors <code>x_point</code> and <code>y_point</code> that define this representation. Finally, using your selectors and constructors, declare a function<code>midpoint_segment</code> that takes a line segment as argument and returns its midpoint (the point whose coordinates are the average of the coordinates of the endpoints). To try your functions, you'll need a way to print points: 
    
    <span id="example-2.1.2-2"></span>
    
    
    
    ```javascript
    function print_point(p) {
        return display("(" + stringify(x_point(p)) + ", "
                           + stringify(y_point(p)) +        ")");
    }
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
: `exercise-2-2.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-2.solution.js mode=raw}
    ```

    <span id="example-2.1.2-3"></span>
    
    
    
    ```javascript
    function x_point(x) {
        return head(x);
    }
    function y_point(x) {
        return tail(x);
    }
    function make_point(x, y) {
        return pair(x, y);
    }
    function make_segment(start_point, end_point) {
        return pair(start_point, end_point);
    }
    function start_segment(x) {
        return head(x);
    }
    function end_segment(x) {
        return tail(x);
    }
    function average(a, b) {
        return (a + b) / 2;
    }
    function mid_point_segment(x) {
        const a = start_segment(x);
        const b = end_segment(x);
        return make_point(average(x_point(a),
                                  x_point(b)),
                          average(y_point(a),
                                  y_point(b)));
    }
    ```

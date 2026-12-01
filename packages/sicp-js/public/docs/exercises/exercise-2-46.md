---
math: latexmath
---

Title
: Exercise 2.46

Prompt
:
    A two-dimensional vector <tp-math value="v"></tp-math> running from the origin to a point can be represented as a pair consisting of an <tp-math value="x"></tp-math>-coordinate and a <tp-math value="y"></tp-math>-coordinate. Implement a data abstraction for vectors by giving a constructor <code>make_vect</code> and corresponding selectors <code>xcor_vect</code> and <code>ycor_vect</code>. In terms of your selectors and constructor, implement functions<code>add_vect</code>,<code>sub_vect</code>, and <code>scale_vect</code> that perform the operations vector addition, vector subtraction, and multiplying a vector by a scalar: <tp-math displaystyle value="\begin{array}{lll}
          (x_1, y_1)+(x_2, y_2) &amp;=&amp; (x_1+x_2, y_1+y_2)\\
          (x_1, y_1)-(x_2, y_2) &amp;=&amp; (x_1-x_2, y_1-y_2)\\
          s\cdot(x, y)&amp;= &amp;(sx, sy)
          \end{array}"></tp-math>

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
: `exercise-2-46.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-46.solution.js mode=raw}
    ```

    <span id="example-2.2.4-17"></span>
    
    
    
    ```javascript
    function make_vect(x, y) {
        return pair(x, y);
    }
    function xcor_vect(vector) {
        return head(vector);
    }
    function ycor_vect(vector) {
        return tail(vector);
    }
    function scale_vect(factor, vector) {
        return make_vect(factor * xcor_vect(vector), 
                         factor * ycor_vect(vector));
    }
    function add_vect(vector1, vector2) {
        return make_vect(xcor_vect(vector1)  
                         + xcor_vect(vector2), 
                         ycor_vect(vector1)  
                         + ycor_vect(vector2));
    }
    function sub_vect(vector1, vector2) {
        return make_vect(xcor_vect(vector1)  
                         - xcor_vect(vector2), 
                         ycor_vect(vector1)  
                         - ycor_vect(vector2));
    }
    ```

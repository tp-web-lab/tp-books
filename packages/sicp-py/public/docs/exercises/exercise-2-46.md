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
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        my_vector_1 = make_vect(1, 2)
        my_vector_2 = make_vect(3, 4)
        return add_vect(my_vector_1, my_vector_2)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-46.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-46.solution.py mode=raw}
    ```

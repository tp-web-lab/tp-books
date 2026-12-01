---
math: latexmath
---

Title
: Exercise 2.2

Prompt
:
    Consider the problem of representing line segments in a plane. Each segment is represented as a pair of points: a starting point and an ending point. Define a constructor <code>make_segment</code> and selectors <code>start_segment</code> and <code>end_segment</code> that define the representation of segments in terms of points. Furthermore, a point can be represented as a pair of numbers: the <tp-math value="x"></tp-math> coordinate and the <tp-math value="y"></tp-math> coordinate. Accordingly, specify a constructor <code>make_point</code> and selectors <code>x_point</code> and <code>y_point</code> that define this representation. Finally, using your selectors and constructors, define a function<code>midpoint_segment</code> that takes a line segment as argument and returns its midpoint (the point whose coordinates are the average of the coordinates of the endpoints). To try your functions, you'll need a way to print points: 
    
    ```python
    def print_point(p):
        print('(' + str(x_point(p)) + ', '
                  + str(y_point(p)) + ')')
    ```
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        seg = make_segment(make_point(0, 0), make_point(1, 1))
        return print_point(midpoint_segment(seg))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-2.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-2.solution.py mode=raw}
    ```

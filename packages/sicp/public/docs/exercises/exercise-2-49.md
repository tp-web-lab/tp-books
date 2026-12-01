---
math: latexmath
---

Title
: Exercise

Prompt
:
    Use `segments->painter` to define the following primitive painters:
    a. The painter that draws the outline of the designated frame.
    b. The painter that draws an "X" by connecting opposite corners of the frame.
    c. The painter that draws a diamond shape by connecting the midpoints of the sides of the frame.
    d. The `wave` painter.

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.49: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.49: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-49.test.scm

Solution
:
    **TP proposed solution**
    
    Use unit-square coordinates. The outline connects (0,0)→(1,0)→(1,1)→(0,1)→(0,0). The X consists of (0,0)→(1,1) and (0,1)→(1,0). The diamond joins the four side midpoints. For wave, choose an explicit polygonal approximation of the pictured silhouette and pass its segment list to segments->painter; unlike the first three, no unique list of coordinates is required.
    
    ```scheme
    ::include{exercise-2-49.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (4 2 4)
    ```

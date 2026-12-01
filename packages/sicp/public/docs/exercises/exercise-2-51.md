---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define the:tp-ref:{href="!sicp-index-f11222221956366b" silent id="index-occ-1067"} `below` operation for painters. `Below` takes two painters as arguments. The resulting painter, given a frame, draws with the first painter in the bottom of the frame and with the second painter in the top. Define `below` in two different ways—first by writing a procedure that is analogous to the `beside`procedure given above, and again in terms of `beside` and suitable rotation operations (from exercise 2.50).

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.51: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.51: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-51.test.scm

Solution
:
    **TP proposed solution**
    
    Transform the lower painter into origin (0,0), corners (1,0),(0,1/2), and the upper painter into origin (0,1/2), corners (1,1/2),(0,1); call both on the frame. Equivalently rotate clockwise both inputs, put them beside each other, then rotate the combined painter counterclockwise.
    
    ```scheme
    ::include{exercise-2-51.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```

---
math: latexmath
---

Title
: Exercise

Prompt
:
    Using primitive multiplier, adder, and constant constraints, define a procedure:tp-ref:{href="!sicp-index-0e694e8f79797d50" silent id="index-occ-1928"}`averager` that takes three connectors `a`, `b`, and `c` as inputs and establishes the constraint that the value of `c` is the average of the values of `a` and `b`.

Context
: [Original page](../19-3-3-modeling-with-mutable-data.md)

Program
:
    ```scheme
    ; Exercise 3.33: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.33: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-33.test.scm

Solution
:
    **TP proposed solution**
    
    Introduce connectors sum and two. Connect `(adder a b sum)`, `(constant 2 two)` and `(multiplier c two sum)`. The network enforces a+b=2c in either direction, rather than merely computing c from fixed inputs.
    
    ```scheme
    ::include{exercise-3-33.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    20
    ```

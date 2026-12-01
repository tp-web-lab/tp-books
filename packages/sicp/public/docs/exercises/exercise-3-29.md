---
math: latexmath
---

Title
: Exercise

Prompt
:
    Another way to construct an:tp-ref:{href="!sicp-index-75b84ed46355b970" silent id="index-occ-1835"} or-gate is as a compound digital logic device, built from and-gates and inverters. Define a procedure`or-gate` that accomplishes this. What is the delay time of the or-gate in terms of `and-gate-delay` and `inverter-delay`?

Context
: [Original page](../19-3-3-modeling-with-mutable-data.md)

Program
:
    ```scheme
    ; Exercise 3.29: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.29: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-29.test.scm

Solution
:
    **TP proposed solution**
    
    By De Morgan, OR(a,b)=NOT(AND(NOT(a),NOT(b))). Allocate the two inverted-input wires and the and-result wire, then connect three inverters and one and-gate. The input-to-output delay is 2*inverter-delay+and-gate-delay.
    
    ```scheme
    ::include{exercise-3-29.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    1
    ```

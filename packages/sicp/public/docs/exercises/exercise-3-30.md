---
math: latexmath
---

Title
: Exercise

Prompt
:
    Figure 3.27 shows a:tp-ref:{href="!sicp-index-0c7082245db70c54" silent id="index-occ-1836"}:tp-ref:{href="!sicp-index-faf1e56e200f42b8" silent id="index-occ-1837"} *ripple-carry adder* formed by stringing together :latexmath:`n` full-adders. This is the simplest form of parallel adder for adding two :latexmath:`n`-bit binary numbers. The inputs :latexmath:`A_{1}`, :latexmath:`A_{2}`, :latexmath:`A_{3}`, …, :latexmath:`A_{n}` and :latexmath:`B_{1}`, :latexmath:`B_{2}`, :latexmath:`B_{3}`, …, :latexmath:`B_{n}` are the two binary numbers to be added (each :latexmath:`A_{k}` and :latexmath:`B_{k}` is a 0 or a 1). The circuit generates :latexmath:`S_{1}`, :latexmath:`S_{2}`, :latexmath:`S_{3}`, …, :latexmath:`S_{n}`, the :latexmath:`n` bits of the sum, and :latexmath:`C`, the carry from the addition. Write a procedure`ripple-carry-adder` that generates this circuit. The procedure should take as arguments three lists of :latexmath:`n` wires each—the :latexmath:`A_{k}`, the :latexmath:`B_{k}`, and the :latexmath:`S_{k}`—and also another wire :latexmath:`C`. The major drawback of the ripple-carry adder is the need to wait for the carry signals to propagate. What is the delay needed to obtain the complete output from an :latexmath:`n`-bit ripple-carry adder, expressed in terms of the delays for and-gates, or-gates, and inverters?

Context
: [Original page](../19-3-3-modeling-with-mutable-data.md)

Program
:
    ```scheme
    ; Exercise 3.30: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.30: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-30.test.scm

Solution
:
    **TP proposed solution**
    
    Connect full adders from the least-significant bit toward the most-significant bit, threading the carry wire. The initial carry is zero; each stage consumes the two input bits and emits its sum bit and next carry. Choose and document list bit order. Worst-case delay is n times the full-adder carry propagation delay; with the book’s construction it is n*(2*half-adder-delay+or-gate-delay).
    
    ```scheme
    ::include{exercise-3-30.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (0 0 1)
    ```

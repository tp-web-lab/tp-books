---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define a procedure:tp-ref:{href="!sicp-index-20752d53eb20384a" silent id="index-occ-2107"}`partial-sums` that takes as argument a stream :latexmath:`S` and returns the stream whose elements are :latexmath:`S_0, S_0+S_1, S_0+S_1+S_2,`…. For example, `(partial-sums integers)` should be the stream :latexmath:`1, 3, 6, 10, 15,\ldots`.

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.55: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.55: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-55.test.scm

Solution
:
    **TP proposed solution**
    
    Let sums be the stream whose head is stream-car(S), and whose tail adds stream-cdr(S) elementwise to sums. Empty input gives the empty stream. The self-reference is safe because the tail is delayed; for positive integers the sequence is 1,3,6,10,… .
    
    ```scheme
    ::include{exercise-3-55.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 3 6 10 15)
    ```

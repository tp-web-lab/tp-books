---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define a procedure:tp-ref:{href="!sicp-index-043a9d01b83e3c6d" silent id="index-occ-2104"}:tp-ref:{href="!sicp-index-35c89a89893ca620" silent id="index-occ-2105"}:tp-ref:{href="!sicp-index-8ac1076b5ecd042e" silent id="index-occ-2106"}`mul-streams`, analogous to `add-streams`, that produces the elementwise product of its two input streams. Use this together with the stream of `integers` to complete the following definition of the stream whose :latexmath:`n`th element (counting from 0) is :latexmath:`n+1` factorial:
    
    ```scheme
    (define factorials (cons-stream 1 (mul-streams ?? ??)))
    ```

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.54: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define factorials (cons-stream 1 (mul-streams ?? ??)))
    
    (define (run-exercise)
      (error "Exercise 3.54: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-54.test.scm

Solution
:
    **TP proposed solution**
    
    Define mul-streams as stream-map with *. The factorial stream is `cons-stream 1 (mul-streams (stream-cdr integers) factorials)` when integers starts at 1. Its elements are 1,2,6,24,…; use a separate initial 0! element only if that indexing is desired.
    
    ```scheme
    ::include{exercise-3-54.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 2 6 24 120 720)
    ```

---
math: latexmath
---

Title
: Exercise

Prompt
:
    Show that we can represent pairs of nonnegative integers using only numbers and arithmetic operations if we represent the pair :latexmath:`a` and :latexmath:`b` as the integer that is the product :latexmath:`2^a 3^b`. Give the corresponding definitions of the procedures`cons`,`car`, and `cdr`.

Context
: [Original page](../11-2-1-introduction-to-data-abstraction.md)

Program
:
    ```scheme
    ; Exercise 2.5: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.5: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-5.test.scm

Solution
:
    **TP proposed solution**
    
    Encode with `(* (expt 2 a) (expt 3 b))`. Decode a by repeatedly dividing by 2 until the remainder is nonzero, counting divisions; decode b analogously with 3. Zero exponents are allowed, so the encoding of (0,0) is 1. Require nonnegative integer inputs and a positive encoded integer.
    
    ```scheme
    ::include{exercise-2-5.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (5 7)
    ```

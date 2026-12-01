---
math: latexmath
---

Title
: Exercise

Prompt
:
    Ben Bitdiddle tells Louis that one way to avoid the trouble in exercise 3.34 is to define a:tp-ref:{href="!sicp-index-6b47126e3aac489e" silent id="index-occ-1930"} squarer as a new primitive constraint. Fill in the missing portions in Ben's outline for a procedure to implement such a constraint:
    
    (define (squarer a b) (define (process-new-value) (if (has-value? b) (if (< (get-value b) 0) (error "square less than 0 - - SQUARER" (get-value b)) :latexmath:`\langle alternative1\rangle`) :latexmath:`\langle alternative2 \rangle`)) (define (process-forget-value) :latexmath:`\langle body1 \rangle`) (define (me request) :latexmath:`\langle body2 \rangle`) :latexmath:`\langle rest\ of\ definition\rangle` me)

Context
: [Original page](../19-3-3-modeling-with-mutable-data.md)

Program
:
    ```scheme
    ; Exercise 3.35: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.35: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-35.test.scm

Solution
:
    **TP proposed solution**
    
    On a new value, if b is known reject a negative b and set a to sqrt(b); otherwise, if a is known, set b to a². On forgetting a value, forget both values attributed to this constraint and then try to derive what remains known. Attach the constraint to both connectors. Choosing the nonnegative root is an explicit convention; the inverse square is not uniquely determined.
    
    ```scheme
    ::include{exercise-3-35.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    7
    ```

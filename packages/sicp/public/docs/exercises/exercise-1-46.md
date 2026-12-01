---
math: latexmath
---

Title
: Exercise

Prompt
:
    Several of the numerical methods described in this chapter are instances of an extremely general computational strategy known as:tp-ref:{href="!sicp-index-0048eac0ca9096c0" silent id="index-occ-0672"}:tp-ref:{href="!sicp-index-2a041e24d867fe24" silent id="index-occ-0673"}:tp-ref:{href="!sicp-index-5d2e213aa96bbbd3" silent id="index-occ-0674"}:tp-ref:{href="!sicp-index-00358fe5874e352e" silent id="index-occ-0675"} *iterative improvement*. Iterative improvement says that, to compute something, we start with an initial guess for the answer, test if the guess is good enough, and otherwise improve the guess and continue the process using the improved guess as the new guess. Write a procedure`iterative-improve` that takes two procedures as arguments: a method for telling whether a guess is good enough and a method for improving a guess. `Iterative-improve` should return as its value a procedure that takes a guess as argument and keeps improving the guess until it is good enough. Rewrite the `sqrt`procedure of section 1.1.7 and the `fixed-point`procedure of section 1.3.3 in terms of `iterative-improve`.

Context
: [Original page](../09-1-3-formulating-abstractions-with-higher-order-procedures.md)

Program
:
    ```scheme
    ; Exercise 1.46: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.46: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-46.test.scm

Solution
:
    **TP proposed solution**
    
    Return an iterator that computes next=improve(guess), compares guess and next using the supplied predicate, and either returns next or repeats. Square root uses Newton’s improvement; fixed point uses f itself. A relative comparison plus equality handles rounding stagnation better than an absolute square-error test.
    
    ```scheme
    ::include{exercise-1-46.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (#t #t)
    ```

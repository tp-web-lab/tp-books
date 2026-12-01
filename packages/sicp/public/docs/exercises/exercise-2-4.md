---
math: latexmath
---

Title
: Exercise

Prompt
:
    Here is an alternative procedural representation of pairs. For this representation, verify that `(car (cons x y))` yields `x` for any objects `x` and `y`.:tp-ref:{href="!sicp-index-5630f21169d6bf4a" silent id="index-occ-0789"}:tp-ref:{href="!sicp-index-329a5b3094e1cbc0" silent id="index-occ-0790"}:tp-ref:{href="!sicp-index-9d6975463a41c19c" silent id="index-occ-0791"}
    
    ```scheme
    (define (cons x y)
      (lambda (m) (m x y)))
    
    (define (car z)
      (z (lambda (p q) p)))
    ```
    
    What is the corresponding definition of:tp-ref:{href="!sicp-index-db6e6200935d0636" silent id="index-occ-0792"} `cdr`? (Hint: To verify that this works, make use of the substitution model of section 1.1.5.)

Context
: [Original page](../11-2-1-introduction-to-data-abstraction.md)

Program
:
    ```scheme
    ; Exercise 2.4: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (cons x y)
    ;   (lambda (m) (m x y)))
    ; 
    ; (define (car z)
    ;   (z (lambda (p q) p)))
    
    (define (run-exercise)
      (error "Exercise 2.4: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-4.test.scm

Solution
:
    **TP proposed solution**
    
    The selector must choose the second argument: `(define (cdr z) (z (lambda (p q) q)))`. Substituting the definition of cons gives `((lambda (p q) q) x y)`, hence y. Use renamed procedures such as procedural-cons in the host interpreter so the experiment does not replace its own pair primitives.
    
    ```scheme
    ::include{exercise-2-4.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (a b)
    ```

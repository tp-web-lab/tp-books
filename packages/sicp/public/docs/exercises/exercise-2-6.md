---
math: latexmath
---

Title
: Exercise

Prompt
:
    In case representing pairs as procedures (exercise 2.4) wasn't mind-boggling enough, consider that, in a language that can manipulate procedures, we can get by without numbers (at least insofar as nonnegative integers are concerned) by implementing 0 and the operation of adding 1 as
    
    ```scheme
    (define zero (lambda (f) (lambda (x) x)))
    
    (define (add-1 n)
      (lambda (f) (lambda (x) (f ((n f) x)))))
    ```
    
    This representation is known as:tp-ref:{href="!sicp-index-a7e7312451b1ea23" silent id="index-occ-0794"} *Church numerals*, after its inventor,:tp-ref:{href="!sicp-index-3e931544f68e0a0e" silent id="index-occ-0795"} Alonzo Church, the logician who invented the :latexmath:`\lambda` calculus.
    
    Define `one` and `two` directly (not in terms of `zero` and `add-1`). (Hint: Use substitution to evaluate `(add-1 zero)`). Give a direct definition of the addition procedure `+` (not in terms of repeated application of `add-1`).

Context
: [Original page](../11-2-1-introduction-to-data-abstraction.md)

Program
:
    ```scheme
    ; Exercise 2.6: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define zero (lambda (f) (lambda (x) x)))
    ; 
    ; (define (add-1 n)
    ;   (lambda (f) (lambda (x) (f ((n f) x)))))
    
    (define (run-exercise)
      (error "Exercise 2.6: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-6.test.scm

Solution
:
    **TP proposed solution**
    
    Church one is `(lambda (f) (lambda (x) (f x)))`; two applies f twice. Addition is `(lambda (f) (lambda (x) ((m f) ((n f) x))))`. Applying the resulting numeral to an increment procedure and then to 0 converts it to an ordinary nonnegative integer.
    
    ```scheme
    ::include{exercise-2-6.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    3
    ```

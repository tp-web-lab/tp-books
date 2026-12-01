---
math: latexmath
---

Title
: Exercise

Prompt
:
    Design a machine to compute:tp-ref:{href="!sicp-index-dc61b4096c7b8d81" silent id="index-occ-3016"} square roots using Newton's method, as described in section 1.1.7 and implemented with the following code in section 1.1.8:
    
    ```scheme
    (define (sqrt x)
      (define (good-enough? guess)
        (< (abs (- (square guess) x)) 0.001))
      (define (improve guess)
        (average guess (/ x guess)))
      (define (sqrt-iter guess)
        (if (good-enough? guess)
            guess
            (sqrt-iter (improve guess))))
      (sqrt-iter 1.0))
    ```
    
    Begin by assuming that `good-enough?` and `improve` operations are available as primitives. Then show how to expand these in terms of arithmetic operations. Describe each version of the `sqrt` machine design by drawing a data-path diagram and writing a controller definition in the register-machine language.

Context
: [Original page](../28-5-1-designing-register-machines.md)

Source
: [Editable project](exercise-5-3.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-3.test.scm

Solution
:
    **TP proposed solution**
    
    Keep x and guess registers, start guess at 1, test good-enough? and repeatedly assign improve(guess,x). Expanding the primitives introduces temporary registers for guess², the error, x/guess and the averaged new guess. Wire the expanded controller to the same test/improvement loop, preserving x and guess until their last uses.
    
    ```scheme
    ::include{exercise-5-3.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```

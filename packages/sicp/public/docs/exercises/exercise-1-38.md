---
math: latexmath
---

Title
: Exercise

Prompt
:
    In 1737, the Swiss mathematician:tp-ref:{href="!sicp-index-6c3fb53cb53e392a" silent id="index-occ-0614"} Leonhard Euler published a memoir *De Fractionibus Continuis*, which included a:tp-ref:{href="!sicp-index-7a5197a439c96eba" silent id="index-occ-0615"}:tp-ref:{href="!sicp-index-4961747b5ab0b2b1" silent id="index-occ-0616"} continued fraction expansion for :latexmath:`e-2`, where :latexmath:`e` is the base of the natural logarithms. In this fraction, the :latexmath:`N_i` are all 1, and the :latexmath:`D_i` are successively 1, 2, 1, 1, 4, 1, 1, 6, 1, 1, 8, …. Write a program that uses your `cont-frac` procedure from exercise 1.37 to approximate :latexmath:`e`, based on Euler's expansion.

Context
: [Original page](../09-1-3-formulating-abstractions-with-higher-order-procedures.md)

Program
:
    ```scheme
    ; Exercise 1.38: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.38: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-38.test.scm

Solution
:
    **TP proposed solution**
    
    Use N(i)=1 and D(i)=2(i+1)/3 when i modulo 3 is 2, otherwise 1. Add 2 to the resulting continued fraction. Denominators begin 1,2,1,1,4,1,1,6,… and the approximation converges to e.
    
    ```scheme
    ::include{exercise-1-38.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```

---
math: latexmath
---

Title
: Exercise

Prompt
:
    A continued fraction representation of the tangent function was published in 1770 by the German mathematician:tp-ref:{href="!sicp-index-39d4b73a298b2bd8" silent id="index-occ-0617"}:tp-ref:{href="!sicp-index-467d876d8ea60f46" silent id="index-occ-0618"}:tp-ref:{href="!sicp-index-44fd3e17c5495afa" silent id="index-occ-0619"} J.H. Lambert:
    
    
    
    ```latexmath
    \begin{array}{lll}
    \tan x & = & {\dfrac{x}{1-
    \dfrac{x^2}{3-
    \dfrac{x^2}{5-
    \dfrac{x^2}{ \ddots }}}}}
    \end{array}
    ```
    
    
    
    where :latexmath:`x` is in radians. Define a procedure `(tan-cf x k)` that computes an approximation to the tangent function based on Lambert's formula. `K` specifies the number of terms to compute, as in exercise 1.37.

Context
: [Original page](../09-1-3-formulating-abstractions-with-higher-order-procedures.md)

Program
:
    ```scheme
    ; Exercise 1.39: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.39: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-39.test.scm

Solution
:
    **TP proposed solution**
    
    For the continued-fraction convention with addition in each denominator, use N(1)=x, N(i)=-x² for i>1, and D(i)=2i-1. This yields x/(1-x²/(3-x²/(5-…))). Increase the depth away from poles and compare against `tan`.
    
    ```scheme
    ::include{exercise-1-39.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```

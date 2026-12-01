---
math: latexmath
---

Title
: Exercise

Prompt
:
    Use the series
    
    
    
    ```latexmath
    \begin{array}{lll}
    \ln 2 &=& 1-\dfrac{1}{2}+\dfrac{1}{3}-\dfrac{1}{4}+\cdots
    \end{array}
    ```
    
    
    
    to compute three sequences of approximations to the natural logarithm of 2,:tp-ref:{href="!sicp-index-6dcbec0038ee5992" silent id="index-occ-2154"} in the same way we did above for :latexmath:`\pi`. How rapidly do these sequences converge?

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.65: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.65: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-65.test.scm

Solution
:
    **TP proposed solution**
    
    Generate alternating terms 1,-1/2,1/3,… and take partial sums. Compare the original sequence, its Euler transform, and the diagonal of the Euler-transform tableau. The original error decreases slowly, the transform accelerates it, and repeated transformation accelerates further until floating-point cancellation dominates.
    
    ```scheme
    ::include{exercise-3-65.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```

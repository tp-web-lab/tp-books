---
math: latexmath
---

Title
: Exercise

Prompt
:
    With:tp-ref:{href="!sicp-index-953f01b0274f08b3" silent id="index-occ-2124"}:tp-ref:{href="!sicp-index-6a03d844d3280468" silent id="index-occ-2125"}:tp-ref:{href="!sicp-index-e473415300392348" silent id="index-occ-2126"}:tp-ref:{href="!sicp-index-de3efd61a6086733" silent id="index-occ-2127"} power series represented as streams of coefficients as in exercise 3.59, adding series is implemented by `add-streams`. Complete the declaration of the following procedure for multiplying series:
    
    ```scheme
    (define (mul-series s1 s2)
      (cons-stream ?? (add-streams ?? ??)))
    ```
    
    You can test your procedure by verifying that :latexmath:`sin^2 x + cos^2 x = 1`, using the series from exercise 3.59.

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.60: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (mul-series s1 s2)
    ;   (cons-stream ?? (add-streams ?? ??)))
    
    (define (run-exercise)
      (error "Exercise 3.60: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-60.test.scm

Solution
:
    **TP proposed solution**
    
    For A=a0+xA1 and B=b0+xB1, the product head is a0*b0 and its tail is a0*B1+A1*B. Implement the latter with add-streams, scale-stream and recursive mul-series, all behind cons-stream. Checking sin²+cos² yields constant coefficient 1 and all remaining coefficients zero.
    
    ```scheme
    ::include{exercise-3-60.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 0 0 0 0 0)
    ```

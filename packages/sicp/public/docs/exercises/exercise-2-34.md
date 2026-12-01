---
math: latexmath
---

Title
: Exercise

Prompt
:
    Evaluating a polynomial in :latexmath:`x` at a given value of :latexmath:`x` can be formulated as an accumulation. We evaluate the polynomial
    
    
    
    ```latexmath
    a_{n} x^n +a_{n-1}x^{n-1}+\cdots + a_{1} x+a_{0}
    ```
    
    
    
    using a well-known algorithm called:tp-ref:{href="!sicp-index-16751f7a47b184cc" silent id="index-occ-0960"}:tp-ref:{href="!sicp-index-c5ecbc24f09e78db" silent id="index-occ-0961"} *Horner's rule*, which structures the computation as
    
    
    
    ```latexmath
    \left(\cdots (a_{n} x+a_{n-1})x+\cdots +a_{1}\right) x+a_{0}
    ```
    
    
    
    In other words, we start with :latexmath:`a_{n}`, multiply by :latexmath:`x`, add :latexmath:`a_{n-1}`, multiply by :latexmath:`x`, and so on, until we reach :latexmath:`a_{0}`.:tp-ref:{href="^2-16"} Fill in the following template to produce a procedure that evaluates a polynomial using Horner's rule. Assume that the coefficients of the polynomial are arranged in a sequence, from :latexmath:`a_{0}` through :latexmath:`a_{n}`.
    
    ```scheme
    (define (horner-eval x coefficient-sequence)
       (accumulate (lambda (this-coeff higher-terms) ??)
                   0
                   coefficient-sequence))
    ```
    
    For example, to compute :latexmath:`1+3x+5x^3+x^5` at :latexmath:`x=2` you would evaluate
    
    ```scheme
    (horner-eval 2 (list 1 3 0 5 0 1))
    ```

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.34: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (horner-eval x coefficient-sequence)
    ;    (accumulate (lambda (this-coeff higher-terms) ??)
    ;                0
    ;                coefficient-sequence))
    ;
    ; (horner-eval 2 (list 1 3 0 5 0 1))
    
    (define (run-exercise)
      (error "Exercise 2.34: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-34.test.scm

Solution
:
    **TP proposed solution**
    
    The accumulation combiner is `(lambda (coefficient higher-terms) (+ coefficient (* x higher-terms)))`, with 0 as initial value. The coefficient sequence runs from constant term upward. For `(1 3 0 5 0 1)` at x=2, the value is 79.
    
    ```scheme
    ::include{exercise-2-34.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    79
    ```

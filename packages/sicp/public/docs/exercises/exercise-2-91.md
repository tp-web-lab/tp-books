---
math: latexmath
---

Title
: Exercise

Prompt
:
    A univariate polynomial can be divided by another one to produce a:tp-ref:{href="!sicp-index-eba33678a22401c0" silent id="index-occ-1479"} polynomial quotient and a polynomial remainder. For example,
    
    
    
    ```latexmath
    \begin{array}{lll}
    \dfrac{x^5-1}{x^2 -1} & = & x^3 +x,\ \text{remainder }x-1
    \end{array}
    ```
    
    
    
    Division can be performed via long division. That is, divide the highest-order term of the dividend by the highest-order term of the divisor. The result is the first term of the quotient. Next, multiply the result by the divisor, subtract that from the dividend, and produce the rest of the answer by recursively dividing the difference by the divisor. Stop when the order of the divisor exceeds the order of the dividend and declare the dividend to be the remainder. Also, if the dividend ever becomes zero, return zero as both quotient and remainder.
    
    We can design a:tp-ref:{href="!sicp-index-5ca50043a37b3e2d" silent id="index-occ-1480"} `div-poly`procedure on the model of `add-poly` and `mul-poly`. The procedure checks to see if the two polys have the same variable. If so, `div-poly` strips off the variable and passes the problem to `div-terms`, which performs the division operation on term lists. `Div-poly` finally reattaches the variable to the result supplied by `div-terms`. It is convenient to design `div-terms` to compute both the quotient and the remainder of a division. `div-terms` can take two term lists as arguments and return a list of the quotient term list and the remainder term list.
    
    Complete the following definition of `div-terms` by filling in the missing expressions. Use this to implement `div-poly`, which takes two polys as arguments and returns a list of the quotient and remainder polys.:tp-ref:{href="!sicp-index-82250fd6099f0f8a" silent id="index-occ-1481"}
    
    ```scheme
    (define (div-terms L1 L2)
      (if (empty-termlist? L1)
        (list (the-empty-termlist) (the-empty-termlist))
          (let ((t1 (first-term L1))
                (t2 (first-term L2)))
            (if (> (order t2) (order t1))
              (list (the-empty-termlist) L1)
              (let ((new-c (div (coeff t1) (coeff t2)))
                (new-o (- (order t1) (order t2))))
        (let ((rest-of-result
               compute rest of result recursively
              ))
          form complete result
                ))))))
    ```

Context
: [Original page](../15-2-5-systems-with-generic-operations.md)

Program
:
    ```scheme
    ; Exercise 2.91: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (div-terms L1 L2)
    ;   (if (empty-termlist? L1)
    ;     (list (the-empty-termlist) (the-empty-termlist))
    ;       (let ((t1 (first-term L1))
    ;             (t2 (first-term L2)))
    ;         (if (> (order t2) (order t1))
    ;           (list (the-empty-termlist) L1)
    ;           (let ((new-c (div (coeff t1) (coeff t2)))
    ;             (new-o (- (order t1) (order t2))))
    ;     (let ((rest-of-result
    ;            compute rest of result recursively
    ;           ))
    ;       form complete result
    ;             ))))))
    
    (define (run-exercise)
      (error "Exercise 2.91: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-91.test.scm

Solution
:
    **TP proposed solution**
    
    If the dividend is empty, return empty quotient and remainder. If its leading order is smaller than the divisor’s, return empty quotient and the dividend. Otherwise divide leading coefficients and subtract the product of that term and the divisor, then recurse. The leading degree must strictly decrease; reject a zero divisor.
    
    ```scheme
    ::include{exercise-2-91.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (((3 1) (1 1)) ((1 1) (0 -1)))
    ```

---
math: latexmath
---

Title
: Exercise

Prompt
:
    Simpson's Rule is a more accurate method of numerical integration than:tp-ref:{href="!sicp-index-95e540698384b845" silent id="index-occ-0538"} the method illustrated above. Using Simpson's Rule, the integral of a function :latexmath:`f` between :latexmath:`a` and :latexmath:`b` is approximated as
    
    
    
    ```latexmath
    \frac{h}{3}[ y_0 +4y_1 +2y_2 +4y_3 +2y_4 +\cdots+2y_{n-2}
    +4y_{n-1}+y_n ]
    ```
    
    
    
    where :latexmath:`h=(b-a)/n`, for some even integer :latexmath:`n`, and :latexmath:`y_k =f(a+kh)`. (Increasing :latexmath:`n` increases the accuracy of the approximation.) Define a procedure that takes as arguments :latexmath:`f`, :latexmath:`a`, :latexmath:`b`, and :latexmath:`n` and returns the value of the integral, computed using Simpson's Rule. Use your procedure to integrate `cube` between 0 and 1 (with :latexmath:`n=100` and :latexmath:`n=1000`), and compare the results to those of the `integral`procedure shown above.

Context
: [Original page](../09-1-3-formulating-abstractions-with-higher-order-procedures.md)

Program
:
    ```scheme
    ; Exercise 1.29: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.29: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-29.test.scm

Solution
:
    **TP proposed solution**
    
    Require a positive even n, set h=(b-a)/n, and sum f(a+kh) with weight 1 at k=0,n, 4 at odd k, and 2 at the remaining even k. Multiply by h/3. Simpson’s rule integrates a cubic exactly in exact arithmetic: the integral of x³ from 0 to 1 is 1/4 for both n=100 and n=1000.
    
    ```scheme
    ::include{exercise-1-29.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    1/4
    ```

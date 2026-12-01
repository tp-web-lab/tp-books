---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define a procedure`cubic` that can be used together with the `newtons-method`procedure in expressions of the form
    
    ```scheme
    (newtons-method (cubic a b c) 1)
    ```
    
    to approximate zeros of the cubic :latexmath:`x^3 +ax^2 +bx +c`.

Context
: [Original page](../09-1-3-formulating-abstractions-with-higher-order-procedures.md)

Program
:
    ```scheme
    ; Exercise 1.40: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (newtons-method (cubic a b c) 1)
    
    (define (run-exercise)
      (error "Exercise 1.40: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-40.test.scm

Solution
:
    **TP proposed solution**
    
    Return a procedure of x evaluating `(+ (* x x x) (* a x x) (* b x) c)`. Pass this procedure to `newtons-method` with a suitable initial guess; different initial guesses may converge to different roots.
    
    ```scheme
    ::include{exercise-1-40.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```

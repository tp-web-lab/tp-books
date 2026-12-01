---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define a procedure`double` that takes a procedure of one argument as argument and returns a procedure that applies the original procedure twice. For example, if `inc` is a procedure that adds 1 to its argument, then `(double inc)` should be a procedure that adds 2. What value is returned by
    
    ```scheme
    (((double (double double)) inc) 5)
    ```

Context
: [Original page](../09-1-3-formulating-abstractions-with-higher-order-procedures.md)

Program
:
    ```scheme
    ; Exercise 1.41: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (((double (double double)) inc) 5)
    
    (define (run-exercise)
      (error "Exercise 1.41: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-41.test.scm

Solution
:
    **TP proposed solution**
    
    Define `(double f)` as `(lambda (x) (f (f x)))`. The expression `(((double (double double)) inc) 5)` applies inc sixteen times and produces 21.
    
    ```scheme
    ::include{exercise-1-41.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    21
    ```

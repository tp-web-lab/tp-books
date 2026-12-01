---
math: latexmath
---

Title
: Exercise

Prompt
:
    Using the results of exercises 1.16 and 1.17, devise a procedure that generates an iterative process for multiplying two integers in terms of adding, doubling, and halving and uses a logarithmic number of steps.:tp-ref:{href="^1-41"}

Context
: [Original page](../08-1-2-procedures-and-the-processes-they-generate.md)

Program
:
    ```scheme
    ; Exercise 1.18: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.18: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-18.test.scm

Solution
:
    **TP proposed solution**
    
    Maintain result+a*b. Initially result=0. If b is even, double a and halve b; otherwise add a to result and decrement b. When b=0 return result. Unlike exercise 1.17, no addition remains pending after the recursive call.
    
    ```scheme
    ::include{exercise-1-18.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (221 -30)
    ```

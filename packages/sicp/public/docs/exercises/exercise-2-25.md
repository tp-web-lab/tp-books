---
math: latexmath
---

Title
: Exercise

Prompt
:
    Give combinations of `car`s and `cdr`s that will pick 7 from each of the following lists:
    
    ```scheme
    (1 3 (5 7) 9)
    
    ((7))
    
    (1 (2 (3 (4 (5 (6 7))))))
    ```

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.25: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (1 3 (5 7) 9)
    ; 
    ; ((7))
    ; 
    ; (1 (2 (3 (4 (5 (6 7))))))
    
    (define (run-exercise)
      (error "Exercise 2.25: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-25.test.scm

Solution
:
    **TP proposed solution**
    
    For `(1 3 (5 7) 9)`, use `(car (cdr (car (cdr (cdr xs)))))`. For `((7))`, use `(car (car xs))`. In the nested chain `(1 (2 (3 (4 (5 (6 7))))))`, apply cadr six times. Each selection follows the actual pair structure, not the printed depth alone.
    
    ```scheme
    ::include{exercise-2-25.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (7 7 7)
    ```

---
math: latexmath
---

Title
: Exercise

Prompt
:
    Complete the following definitions of `reverse`:tp-ref:{href="!sicp-index-032822f48d606227" silent id="index-occ-0982"} (exercise 2.18) in terms of `fold-right` and `fold-left` from exercise 2.38:
    
    ```scheme
    (define (reverse sequence)
      (fold-right (lambda (x y) ??) nil sequence))
    ```
    
    ```scheme
    (define (reverse sequence)
      (fold-left (lambda (x y) ??) nil sequence))
    ```

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.39: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (reverse sequence)
    ;   (fold-right (lambda (x y) ??) nil sequence))
    ;
    ; (define (reverse sequence)
    ;   (fold-left (lambda (x y) ??) nil sequence))
    
    (define (run-exercise)
      (error "Exercise 2.39: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-39.test.scm

Solution
:
    **TP proposed solution**
    
    For fold-right, combine x and accumulated y as `(append y (list x))`, with the empty list; this is quadratic. For fold-left, combine accumulator and x with `(cons x accumulator)`; this version is linear.
    
    ```scheme
    ::include{exercise-2-39.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((3 2 1) (3 2 1))
    ```

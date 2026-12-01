---
math: latexmath
---

Title
: Exercise

Prompt
:
    The procedure`square-list` takes a list of numbers as argument and returns a list of the squares of those numbers.
    
    ::: tp-scheme {mode="simple" id="example-040" title="Example 40" filename="example-040.scm" src="examples/example-040.scm" tracer query="(square-list (list 1 2 3 4))"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    (1 4 9 16)
    ```
    
    </details>
    
    Here are two different definitions of `square-list`. Complete both of them by filling in the missing expressions:
    
    ```scheme
    (define (square-list items)
      (if (null? items)
          nil
          (cons ?? ??)))
    ```
    
    ```scheme
    (define (square-list items)
      (map ?? ??))
    ```

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.21: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (square-list items)
    ;   (if (null? items)
    ;       nil
    ;       (cons ?? ??)))
    ;
    ; (define (square-list items)
    ;   (map ?? ??))
    
    (define (run-exercise)
      (error "Exercise 2.21: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-21.test.scm

Solution
:
    **TP proposed solution**
    
    The direct version returns the empty list at the end, otherwise conses the square of car onto square-list(cdr). The higher-order version is `(map (lambda (x) (* x x)) items)`. Both preserve order and return a fresh list.
    
    ```scheme
    ::include{exercise-2-21.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((1 4 9) (1 4 9))
    ```

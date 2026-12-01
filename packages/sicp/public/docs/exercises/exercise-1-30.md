---
math: latexmath
---

Title
: Exercise

Prompt
:
    The:tp-ref:{href="!sicp-index-53e52dfdd16f5a10" silent id="index-occ-0540"} `sum`procedure above generates a linear recursion. The procedure can be rewritten so that the sum is performed iteratively. Show how to do this by filling in the missing expressions in the following definition:
    
    ```scheme
    (define (sum term a next b)
      (define (iter a result)
        (if ??
            ??
            (iter ?? ??)))
      (iter ?? ??))
    ```

Context
: [Original page](../09-1-3-formulating-abstractions-with-higher-order-procedures.md)

Program
:
    ```scheme
    ; Exercise 1.30: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (sum term a next b)
    ;   (define (iter a result)
    ;     (if ??
    ;         ??
    ;         (iter ?? ??)))
    ;   (iter ?? ??))
    
    (define (run-exercise)
      (error "Exercise 1.30: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-30.test.scm

Solution
:
    **TP proposed solution**
    
    The accumulator starts at 0; the next loop state is `(next a)` and `(+ result (term a))`. Return result when a>b. This visits the same terms as the recursive sum but keeps no pending additions.
    
    ```scheme
    ::include{exercise-1-30.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    5050
    ```

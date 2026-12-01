---
math: latexmath
---

Title
: Exercise

Prompt
:
    a. Show that `sum` and `product`:tp-ref:{href="!sicp-index-6cd7511e8d67c1ed" silent id="index-occ-0545"}:tp-ref:{href="!sicp-index-6618d5c53e96fada" silent id="index-occ-0546"} (exercise 1.31) are both special cases of a still more general notion called:tp-ref:{href="!sicp-index-81ddc96e01a1955b" silent id="index-occ-0547"} `accumulate` that combines a collection of terms, using some general accumulation function:
    
    ```scheme
    (accumulate combiner null-value term a next b)
    ```
    
    `Accumulate` takes as arguments the same term and range specifications as `sum` and `product`, together with a `combiner`procedure (of two arguments) that specifies how the current term is to be combined with the accumulation of the preceding terms and a `null-value` that specifies what base value to use when the terms run out. Write `accumulate` and show how `sum` and `product` can both be defined as simple calls to `accumulate`.
    b. If your `accumulate`procedure generates a recursive process, write one that generates an iterative process. If it generates an iterative process, write one that generates a recursive process.

Context
: [Original page](../09-1-3-formulating-abstractions-with-higher-order-procedures.md)

Program
:
    ```scheme
    ; Exercise 1.32: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (accumulate combiner null-value term a next b)
    
    (define (run-exercise)
      (error "Exercise 1.32: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-32.test.scm

Solution
:
    **TP proposed solution**
    
    The recursive accumulate returns `null-value` for an empty range and otherwise `(combiner (term a) (accumulate combiner null-value term (next a) next b))`. Sum uses + and 0; product uses * and 1. A tail-recursive left accumulation updates its result with the next term; for a non-associative combiner that changes the grouping, so specify the order or explicitly store/reverse the terms to reproduce the right fold.
    
    ```scheme
    ::include{exercise-1-32.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (55 120)
    ```

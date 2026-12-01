---
math: latexmath
---

Title
: Exercise

Prompt
:
    An:tp-ref:{href="!sicp-index-f8b2ff94e3ba7eda" silent id="index-occ-1558"} *accumulator* is a procedure that is called repeatedly with a single numeric argument and accumulates its arguments into a sum. Each time it is called, it returns the currently accumulated sum. Write a procedure:tp-ref:{href="!sicp-index-d1fc32180d0af0d5" silent id="index-occ-1559"}`make-accumulator` that generates accumulators, each maintaining an independent sum. The input to `make-accumulator` should specify the initial value of the sum; for example
    
    ```scheme
    (define A (make-accumulator 5))
    ```
    
    ::: tp-scheme {mode="simple" id="example-062" title="Example 62" filename="example-062.scm" src="examples/example-062.scm" tracer query="(run-example)"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    15
    25
    ```
    
    </details>

Context
: [Original page](../17-3-1-assignment-and-local-state.md)

Program
:
    ```scheme
    ; Exercise 3.1: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define A (make-accumulator 5))
    
    (define (run-exercise)
      (error "Exercise 3.1: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-1.test.scm

Solution
:
    **TP proposed solution**
    
    Close over an initial total and return a procedure that adds its argument with set!, then returns the updated total. Different calls to make-accumulator create independent totals.
    
    ```scheme
    ::include{exercise-3-1.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (15 25)
    ```

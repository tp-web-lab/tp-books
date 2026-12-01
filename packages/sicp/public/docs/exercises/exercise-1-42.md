---
math: latexmath
---

Title
: Exercise

Prompt
:
    Let :latexmath:`f` and :latexmath:`g` be two one-argument functions. The:tp-ref:{href="!sicp-index-1e6db49367cdd86e" silent id="index-occ-0661"}:tp-ref:{href="!sicp-index-d2c3be621fbe4766" silent id="index-occ-0662"} *composition*:latexmath:`f` after :latexmath:`g` is defined to be the function :latexmath:`x\mapsto f(g(x))`. Define a procedure`compose` that implements composition. For example, if `inc` is a procedure that adds 1 to its argument,
    
    ::: tp-scheme {mode="simple" id="example-023" title="Example 23" filename="example-023.scm" src="examples/example-023.scm" tracer query="((compose square inc) 6)"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    49
    ```
    
    </details>

Context
: [Original page](../09-1-3-formulating-abstractions-with-higher-order-procedures.md)

Program
:
    ```scheme
    ; Exercise 1.42: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.42: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-42.test.scm

Solution
:
    **TP proposed solution**
    
    Define `(compose f g)` as `(lambda (x) (f (g x)))`. Thus `((compose square inc) 6)` computes square(7), which is 49.
    
    ```scheme
    ::include{exercise-1-42.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    49
    ```

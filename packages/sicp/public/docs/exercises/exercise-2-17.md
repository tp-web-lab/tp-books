---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define a procedure:tp-ref:{href="!sicp-index-bd0063589815069c" silent id="index-occ-0884"}:tp-ref:{href="!sicp-index-692f76722bbe9562" silent id="index-occ-0885"}`last-pair` that returns the list that contains only the last element of a given (nonempty) list:
    
    ::: tp-scheme {mode="simple" id="example-034" title="Example 34" filename="example-034.scm" src="examples/example-034.scm" tracer query="(last-pair (list 23 72 149 34))"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    (34)
    ```
    
    </details>

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.17: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.17: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-17.test.scm

Solution
:
    **TP proposed solution**
    
    On a nonempty list, return the current list when its cdr is null; otherwise recurse on its cdr. This returns a one-element list, not the final element alone.
    
    ```scheme
    ::include{exercise-2-17.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (34)
    ```

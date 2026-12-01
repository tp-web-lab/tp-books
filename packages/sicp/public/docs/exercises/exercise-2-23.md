---
math: latexmath
---

Title
: Exercise

Prompt
:
    The procedure:tp-ref:{href="!sicp-index-3e223f994ed34c79" silent id="index-occ-0902"}`for-each` is similar to `map`. It takes as arguments a procedure and a list of elements. However, rather than forming a list of the results, `for-each` just applies the procedure to each of the elements in turn, from left to right. The values returned by applying the procedure to the elements are not used at all—`for-each` is used with procedures that perform an action, such as printing. For example,
    
    ::: tp-scheme {mode="simple" id="example-041" title="Example 41" filename="example-041.scm" src="examples/example-041.scm" tracer query="(run-example)"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    57
    321
    88
    ```
    
    </details>
    
    The value returned by the call to `for-each` (not illustrated above) can be something arbitrary, such as true. Give an implementation of `for-each`.

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.23: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.23: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-23.test.scm

Solution
:
    **TP proposed solution**
    
    If the list is empty return an unspecified or explicitly chosen completion value; otherwise call the procedure on car and then recurse on cdr in a begin. Do not construct a result list. Side effects occur from left to right.
    
    ```scheme
    ::include{exercise-2-23.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    6
    ```

---
math: latexmath
---

Title
: Exercise

Prompt
:
    Modify your `reverse`procedure of exercise 2.18 to produce a:tp-ref:{href="!sicp-index-db2d43611064d3f7" silent id="index-occ-0915"}:tp-ref:{href="!sicp-index-dacba5fe9a426e81" silent id="index-occ-0916"} `deep-reverse`procedure that takes a list as argument and returns as its value the list with its elements reversed and with all sublists deep-reversed as well. For example,
    
    ```scheme
    (define x (list (list 1 2) (list 3 4)))
    ```
    
    ::: tp-scheme {mode="simple" id="example-043" title="Example 43" filename="example-043.scm" src="examples/example-043.scm" tracer query="(run-example)"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    ((1 2) (3 4))
    ((3 4) (1 2))
    ((4 3) (2 1))
    ```
    
    </details>

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.27: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define x (list (list 1 2) (list 3 4)))
    
    (define (run-exercise)
      (error "Exercise 2.27: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-27.test.scm

Solution
:
    **TP proposed solution**
    
    Return the empty list at the end. Walk the list while consing each deep-reversed sublist (or unchanged atomic element) onto an accumulator. Recursion handles nested lists; the accumulator reverses each level. A definition for proper lists should explicitly reject improper tails rather than silently treating them as lists.
    
    ```scheme
    ::include{exercise-2-27.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((4 3) (2 1))
    ```

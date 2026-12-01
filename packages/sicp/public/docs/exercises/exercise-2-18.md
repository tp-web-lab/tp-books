---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define a procedure:tp-ref:{href="!sicp-index-3fdc43d137745a9d" silent id="index-occ-0886"}:tp-ref:{href="!sicp-index-52c9768ff21def4c" silent id="index-occ-0887"}`reverse` that takes a list as argument and returns a list of the same elements in reverse order:
    
    ::: tp-scheme {mode="simple" id="example-035" title="Example 35" filename="example-035.scm" src="examples/example-035.scm" tracer query="(reverse (list 1 4 9 16 25))"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    (25 16 9 4 1)
    ```
    
    </details>

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.18: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.18: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-18.test.scm

Solution
:
    **TP proposed solution**
    
    Use a tail-recursive loop with an initially empty accumulator; repeatedly cons the first element onto the accumulator and advance along the input. Return the accumulator when the input is empty. This takes linear time and does not mutate the original list.
    
    ```scheme
    ::include{exercise-2-18.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (25 16 9 4 1)
    ```

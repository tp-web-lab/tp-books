---
math: latexmath
---

Title
: Exercise

Prompt
:
    In software-testing applications, it is useful to be able to count the number of times a given procedure is called during the course of a computation. Write a procedure:tp-ref:{href="!sicp-index-741fc4d7b70b2ca4" silent id="index-occ-1560"}:tp-ref:{href="!sicp-index-df2c4585683c8c2f" silent id="index-occ-1561"}:tp-ref:{href="!sicp-index-1614e33c75f8dae1" silent id="index-occ-1562"}`make-monitored` that takes as input a procedure,`f`, that itself takes one input. The result returned by `make-monitored` is a third procedure, say `mf`, that keeps track of the number of times it has been called by maintaining an internal counter. If the input to `mf` is the special symbol `how-many-calls`, then `mf` returns the value of the counter. If the input is the special symbol `reset-count`, then `mf` resets the counter to zero. For any other input, `mf` returns the result of calling `f` on that input and increments the counter. For instance, we could make a monitored version of the `sqrt`procedure:
    
    ```scheme
    (define s (make-monitored sqrt))
    ```
    
    ::: tp-scheme {mode="simple" id="example-063" title="Example 63" filename="example-063.scm" src="examples/example-063.scm" tracer query="(begin (write (s 100)) (newline) (s 'how-many-calls?))"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    10
    1
    ```
    
    </details>

Context
: [Original page](../17-3-1-assignment-and-local-state.md)

Program
:
    ```scheme
    ; Exercise 3.2: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define s (make-monitored sqrt))
    
    (define (run-exercise)
      (error "Exercise 3.2: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-2.test.scm

Solution
:
    **TP proposed solution**
    
    Close over a count initially zero. The message how-many-calls? returns it and reset-count resets it without calling f; an ordinary argument increments the count and is passed to f. Increment before the call if attempts that raise errors should count; document that convention. The reserved messages cannot simultaneously be ordinary inputs to f.
    
    ```scheme
    ::include{exercise-3-2.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    2
    ```

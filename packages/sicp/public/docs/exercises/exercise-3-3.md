---
math: latexmath
---

Title
: Exercise

Prompt
:
    Modify the `make-account`procedure so that it creates:tp-ref:{href="!sicp-index-cef5af7d288bd98a" silent id="index-occ-1563"}:tp-ref:{href="!sicp-index-9da0aaec88470d25" silent id="index-occ-1564"} password-protected accounts. That is, `make-account` should take a symbol as an additional argument, as in
    
    ```scheme
    (define acc (make-account 100 'secret-password))
    ```
    
    The resulting account object should process a request only if it is accompanied by the password with which the account was created, and should otherwise return a complaint:
    
    ::: tp-scheme {mode="simple" id="example-064" title="Example 64" filename="example-064.scm" src="examples/example-064.scm" tracer query="(begin (write ((acc 'secret-password 'withdraw) 40)) (newline) ((acc 'some-other-password 'deposit) 50))"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    60
    "Incorrect password"
    ```
    
    </details>

Context
: [Original page](../17-3-1-assignment-and-local-state.md)

Program
:
    ```scheme
    ; Exercise 3.3: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define acc (make-account 100 'secret-password))
    
    (define (run-exercise)
      (error "Exercise 3.3: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-3.test.scm

Solution
:
    **TP proposed solution**
    
    Extend make-account with a password captured in its closure. Dispatch accepts a supplied password and an operation name. A correct password selects withdraw/deposit; an incorrect password returns a one-argument procedure producing the error message, so the usual two-stage call shape is preserved. Invalid operations still signal an error.
    
    ```scheme
    ::include{exercise-3-3.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ("Incorrect password" 60)
    ```

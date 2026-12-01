---
math: latexmath
---

Title
: Exercise

Prompt
:
    If :latexmath:`f` is a numerical function and:tp-ref:{href="!sicp-index-2cbacaa5c711fe64" silent id="index-occ-0663"} :latexmath:`n` is a positive integer, then we can form the :latexmath:`n`th:tp-ref:{href="!sicp-index-2cbacaa5c711fe64" silent id="index-occ-0664"} repeated application of :latexmath:`f`, which is defined to be the function whose value at :latexmath:`x` is :latexmath:`f(f(\ldots(f(x))\ldots))`. For example, if :latexmath:`f` is the function :latexmath:`x \mapsto x+1`, then the :latexmath:`n`th repeated application of :latexmath:`f` is the function :latexmath:`x \mapsto x+n`. If :latexmath:`f` is the operation of squaring a number, then the :latexmath:`n`th repeated application of :latexmath:`f` is the function that raises its argument to the :latexmath:`2^n`th power. Write a procedure that takes as inputs a procedure that computes :latexmath:`f` and a positive integer :latexmath:`n` and returns the procedure that computes the :latexmath:`n`th repeated application of :latexmath:`f`. Your procedure should be able to be used as follows:
    
    ::: tp-scheme {mode="simple" id="example-024" title="Example 24" filename="example-024.scm" src="examples/example-024.scm" tracer query="((repeated square 2) 5)"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    625
    ```
    
    </details>
    
    Hint: You may find it convenient to use `compose` from exercise 1.42.

Context
: [Original page](../09-1-3-formulating-abstractions-with-higher-order-procedures.md)

Program
:
    ```scheme
    ; Exercise 1.43: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.43: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-43.test.scm

Solution
:
    **TP proposed solution**
    
    Start with the identity function and compose f with the accumulated procedure n times, or recursively compose f with repeated(f,n-1). Return identity at n=0; reject negative n. `((repeated square 2) 5)` is 625.
    
    ```scheme
    ::include{exercise-1-43.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    625
    ```

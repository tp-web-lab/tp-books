---
math: latexmath
---

Title
: Exercise

Prompt
:
    If we had not realized that:tp-ref:{href="!sicp-index-91322ba37dcda394" silent id="index-occ-2696"} `require` could be implemented as an ordinary procedure that uses `amb`, to be defined by the user as part of a nondeterministic program, we would have had to implement it as a special form. This would require syntax procedures
    
    ```scheme
    (define (require? exp) (tagged-list? exp 'require))
    
    (define (require-predicate exp) (cadr exp))
    ```
    
    and a new clause in the dispatch in `analyze`
    
    ```scheme
    ((require? exp) (analyze-require exp))
    ```
    
    as well the procedure`analyze-require` that handles `require` expressions. Complete the following definition of `analyze-require`.
    
    ```scheme
    (define (analyze-require exp)
      (let ((pproc (analyze (require-predicate exp))))
        (lambda (env succeed fail)
          (pproc env
                 (lambda (pred-value fail2)
                   (if ??
                       ??
                       (succeed 'ok fail2)))
                 fail))))
    ```

Context
: [Original page](../25-4-3-variations-on-a-scheme-nondeterministic-computing.md)

Source
: [Editable project](exercise-4-55.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-55.test.scm

Solution
:
    **TP proposed solution**
    
    Analyze the predicate. On a true value call succeed with the usual success value and the predicate’s failure continuation. On false invoke that failure continuation immediately. The construct prunes the current branch without manufacturing a result.
    
    ```scheme
    ::include{exercise-4-55.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (2 3)
    ```

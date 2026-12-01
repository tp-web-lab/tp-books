---
math: latexmath
---

Title
: Exercise

Prompt
:
    Implement a new construct called `if-fail` that permits the user to catch the failure of an expression. `If-fail` takes two expressions. It evaluates the first expression as usual and returns as usual if the evaluation succeeds. If the evaluation fails, however, the value of the second expression is returned, as in the following example:
    
    ```text
    ;;; Amb-Eval input:
    ```
    
    ::: tp-scheme {mode="simple" id="example-107" title="Example 107" filename="example-107.scm" src="examples/example-107.scm" query="(run-adapted-example)"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    ;;; Starting a new problem
    ;;; Amb-Eval value:
    all-odd
    
    ;;; Amb-Eval input:
    ;;; Starting a new problem
    ;;; Amb-Eval value:
    8
    ```
    
    </details>

Context
: [Original page](../25-4-3-variations-on-a-scheme-nondeterministic-computing.md)

Source
: [Editable project](exercise-4-53.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-53.test.scm

Solution
:
    **TP proposed solution**
    
    Analyze both expressions. Run the first with the normal success continuation but replace its ultimate failure continuation by one that evaluates the fallback in the original environment. Backtracking first exhausts the first expression’s alternatives; only then does it enter the fallback.
    
    ```scheme
    ::include{exercise-4-53.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 2 done)
    ```

---
math: latexmath
---

Title
: Exercise

Prompt
:
    Implement a new kind of assignment called `permanent-set!` that is not undone upon failure. For example, we can choose two distinct elements from a list and count the number of trials required to make a successful choice as follows:
    
    ::: tp-scheme {mode="simple" id="example-106" title="Example 106" filename="example-106.scm" src="examples/example-106.scm" query="(begin (amb-run '(let ((x (an-element-of '(a b c))) (y (an-element-of '(a b c)))) (permanent-set! count (+ count 1)) (require (not (eq? x y))) (list x y count)) #t) (amb-next #t))"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    ;;; Starting a new problem
    ;;; Amb-Eval value:
    (a b 2)
    
    ;;; Amb-Eval input:
    ;;; Amb-Eval value:
    (a c 3)
    ```
    
    </details>
    
    What values would have been displayed if we had used `set!` here rather than `permanent-set!`?

Context
: [Original page](../25-4-3-variations-on-a-scheme-nondeterministic-computing.md)

Source
: [Editable project](exercise-4-52.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-52.test.scm

Solution
:
    **TP proposed solution**
    
    Analyze the assigned value normally, then update the environment and call the success continuation with the incoming failure continuation unchanged. Ordinary assignment wraps failure with a restoration of the old value; permanent-set! deliberately omits that restoration.
    
    ```scheme
    ::include{exercise-4-52.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((3) 3)
    ```

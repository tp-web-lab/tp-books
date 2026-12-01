---
math: latexmath
---

Title
: Exercise

Prompt
:
    The `compile-and-go` interface implemented in this section is awkward, since the compiler can be called only once (when the evaluator machine is started). Augment the compiler–interpreter interface by providing a:tp-ref:{href="!sicp-index-89112e154769f572" silent id="index-occ-3543"} `compile-and-run` primitive that can be called from within the explicit-control evaluator as follows:
    
    ```scheme
    ;;; EC-Eval input:
    ```
    
    ::: tp-scheme {mode="simple" id="example-118" title="Example 118" filename="example-118.scm" src="examples/example-118.scm" query="(machine-value '(define (factorial n) (if (= n 1) 1 (* (factorial (- n 1)) n))) #t #f #t)"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    ;;; EC-Eval value:
    ok
    ```
    
    </details>
    
    ```scheme
    ;;; EC-Eval input:
    ```
    
    ::: tp-scheme {mode="simple" id="example-119" title="Example 119" filename="example-119.scm" src="examples/example-119.scm" query="(machine-value '(factorial 5) #f #f #t)"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    ;;; EC-Eval value:
    120
    ```
    
    </details>

Context
: [Original page](../32-5-5-compilation.md)

Source
: [Editable project](exercise-5-48.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-48.test.scm

Solution
:
    **TP proposed solution**
    
    Install compile-and-run as an evaluator operation that compiles the supplied expression for value/return linkage, assembles it for the existing machine and jumps to that instruction sequence. Keep the current global environment rather than reinitializing it. Arrange continue so execution returns to the interactive loop, allowing successive compilations to share definitions.
    
    ```scheme
    ::include{exercise-5-48.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    81
    ```

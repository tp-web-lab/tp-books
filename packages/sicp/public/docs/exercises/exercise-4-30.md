---
math: latexmath
---

Title
: Exercise

Prompt
:
    Exhibit a program that you would expect to run much more slowly without memoization than with memoization. Also, consider the following interaction, where the `id`procedure is defined as in exercise 4.28 and `count` starts at 0:
    
    ::: tp-scheme {mode="simple" id="example-096" title="Example 96" filename="example-096.scm" src="examples/example-096.scm" tracer query="(begin (l-input '(square (id 10))) (l-input 'count))"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    ;;; L-Eval input:
    (square (id 10))
    ;;; L-Eval value:
    response
    ;;; L-Eval input:
    count
    ;;; L-Eval value:
    response
    ```
    
    </details>
    
    Give the responses both when the evaluator memoizes and when it does not.

Context
: [Original page](../24-4-2-variations-on-a-scheme-lazy-evaluation.md)

Source
: [Editable project](exercise-4-30.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-30.test.scm

Solution
:
    **TP proposed solution**
    
    A recursive computation that uses the same delayed expensive argument many times repeats its evaluation without memoization. In the id/count experiment, forcing a memoized argument executes its side effect once and caches the result; nonmemoized forcing repeats the effect. A concrete example is a procedure multiplying its argument by itself while that argument performs a counted expensive computation.
    
    ```scheme
    ::include{exercise-4-30.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    1
    ```

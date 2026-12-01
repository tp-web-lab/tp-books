---
math: latexmath
---

Title
: Exercise

Prompt
:
    Ben Bitdiddle and Alyssa P. Hacker:tp-ref:{href="!sicp-index-0be35e9891f9d460" silent id="index-occ-2506"}:tp-ref:{href="!sicp-index-be360cebd77d978b" silent id="index-occ-2507"} disagree over the importance of lazy evaluation for implementing things such as `unless`. Ben points out that it's possible to implement `unless` in applicative order as a special form. Alyssa counters that, if one did that, `unless` would be merely syntax, not a procedure that could be used in conjunction with higher-order procedures. Fill in the details on both sides of the argument. Show how to implement `unless` as a derived expression (like `cond` or `let`), and give an example of a situation where it might be useful to have `unless` available as a procedure, rather than as a special form.

Context
: [Original page](../24-4-2-variations-on-a-scheme-lazy-evaluation.md)

Source
: [Editable project](exercise-4-27.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-27.test.scm

Solution
:
    **TP proposed solution**
    
    Implement unless as derived syntax `(if condition exceptional-value usual-value)`, preserving the specified argument order. It then avoids evaluating the unused branch. But a special form is not a first-class procedure: it cannot be passed to map or selected as an ordinary value. A lazy evaluator can use the procedure form in those higher-order contexts.
    
    ```scheme
    ::include{exercise-4-27.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    42
    ```

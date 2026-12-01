---
math: latexmath
---

Title
: Exercise

Prompt
:
    Using the:tp-ref:{href="!sicp-index-c51669737d8e34d7" silent id="index-occ-3416"}:tp-ref:{href="!sicp-index-e7277e390a111ffd" silent id="index-occ-3417"} `preserving` mechanism, the compiler will avoid saving and restoring `env` around the evaluation of the operator of a combination in the case where the operator is a symbol. We could also build such optimizations into the evaluator. Indeed, the explicit-control evaluator of section 5.4 already performs a similar optimization, by treating combinations with no operands as a special case.
    a. Extend the explicit-control evaluator to recognize as a separate class of expressions combinations whose operator is a symbol, and to take advantage of this fact in evaluating such expressions.
    b. Alyssa P. Hacker suggests that by extending the evaluator to recognize more and more special cases we could incorporate all the compiler's optimizations, and that this would eliminate the advantage of compilation altogether. What do you think of this idea?

Context
: [Original page](../32-5-5-compilation.md)

Source
: [Editable project](exercise-5-32.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-32.test.scm

Solution
:
    **TP proposed solution**
    
    Detect an operator that is already a variable and perform its lookup directly, avoiding evaluation-state saves that a general expression would require. Other expressions still take the normal path. This removes interpretation overhead for a common case, but does not replace all compiler optimizations: compilation can use static control flow, lexical addresses and register-liveness information.
    
    ```scheme
    ::include{exercise-5-32.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    42
    ```

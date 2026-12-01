---
math: latexmath
---

Title
: Exercise

Prompt
:
    One way to understand the compiler's:tp-ref:{href="!sicp-index-4602611cacc79e59" silent id="index-occ-3492"}:tp-ref:{href="!sicp-index-071f5348f91af04b" silent id="index-occ-3493"} `preserving` mechanism for optimizing stack usage is to see what extra operations would be generated if we did not use this idea. Modify `preserving` so that it always generates the `save` and `restore` operations. Compile some simple expressions and identify the unnecessary stack operations that are generated. Compare the code to that generated with the `preserving` mechanism intact.

Context
: [Original page](../32-5-5-compilation.md)

Source
: [Editable project](exercise-5-37.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-37.test.scm

Solution
:
    **TP proposed solution**
    
    Change preserving to insert a save before the first sequence and a restore after it for every requested register, even if the register is neither needed by the second sequence nor modified by the first. Compare generated code and stack counts; semantics are unchanged for these well-nested saves, but unnecessary stack operations increase.
    
    ```scheme
    ::include{exercise-5-37.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    49
    ```

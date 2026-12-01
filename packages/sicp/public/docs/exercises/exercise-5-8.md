---
math: latexmath
---

Title
: Exercise

Prompt
:
    The following register-machine code is ambiguous, because the label `here` is defined more than once:
    
    ```scheme
    start
      (goto (label here))
    here
      (assign a (const 3))
      (goto (label there))
    here
      (assign a (const 4))
      (goto (label there))
    there
    ```
    
    With the simulator as written, what will the contents of register `a` be when control reaches `there`? Modify the `extract-labels`procedure so that the assembler will signal an error if the same label name is used to indicate two different locations.

Context
: [Original page](../29-5-2-a-register-machine-simulator.md)

Source
: [Editable project](exercise-5-8.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-8.test.scm

Solution
:
    **TP proposed solution**
    
    When extracting a label, first check whether that symbol already occurs in the label table; if so signal a duplicate-label error instead of installing another association. With the original first-match lookup, the later/earlier association chosen depends on construction order; rejecting the ambiguity is safer than relying on it.
    
    ```scheme
    ::include{exercise-5-8.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```

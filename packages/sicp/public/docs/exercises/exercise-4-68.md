---
math: latexmath
---

Title
: Exercise

Prompt
:
    Devise a:tp-ref:{href="!sicp-index-ef6b98b094bd24e5" silent id="index-occ-2849"}:tp-ref:{href="!sicp-index-d2d3b59cc6883470" silent id="index-occ-2850"} way to install a loop detector in the query system so as to avoid the kinds of simple loops illustrated in the text and in exercise 4.65. The general idea is that the system should maintain some sort of history of its current chain of deductions and should not begin processing a query that it is already working on. Describe what kind of information (patterns and frames) is included in this history, and how the check should be made. (After you study the details of the query-system implementation in section 4.4.4, you may want to modify the system to include your loop detector.)

Context
: [Original page](../26-4-4-logic-programming.md)

Source
: [Editable project](exercise-4-68.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-68.test.scm

Solution
:
    **TP proposed solution**
    
    Carry an ancestor history of normalized query/frame states through rule application. Rename variables canonically and compare relevant bindings; if the same state reappears on the current branch without progress, fail that branch. A global visited-query set would incorrectly suppress valid answers in other frames. This is a useful loop check, not a complete decision procedure for termination.
    
    ```scheme
    ::include{exercise-4-68.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ()
    ```

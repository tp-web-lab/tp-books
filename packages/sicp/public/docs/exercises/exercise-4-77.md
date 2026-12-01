---
math: latexmath
---

Title
: Exercise

Prompt
:
    Our implementation of `and` as a series combination of queries:tp-ref:{href="!sicp-index-ef6b98b094bd24e5" silent id="index-occ-2948"}:tp-ref:{href="!sicp-index-e1431125da42ee69" silent id="index-occ-2949"}:tp-ref:{href="!sicp-index-dd1073c04eeb6892" silent id="index-occ-2950"} (figure 4.5) is elegant, but it is inefficient because in processing the second query of the `and` we must scan the data base for each frame produced by the first query. If the data base has :latexmath:`N` elements, and a typical query produces a number of output frames proportional to :latexmath:`N` (say :latexmath:`N/k`), then scanning the data base for each frame produced by the first query will require :latexmath:`N^{2}/k` calls to the pattern matcher. Another approach would be to process the two clauses of the `and` separately, then look for all pairs of output frames that are compatible. If each query produces :latexmath:`N/k` output frames, then this means that we must perform :latexmath:`N^{2}/k^{2}` compatibility checks—a factor of :latexmath:`k` fewer than the number of matches required in our current method.
    
    Devise an implementation of `and` that uses this strategy. You must implement a procedure that takes two frames as inputs, checks whether the bindings in the frames are compatible, and, if so, produces a frame that merges the two sets of bindings. This operation is similar to unification.

Context
: [Original page](../26-4-4-logic-programming.md)

Source
: [Editable project](exercise-4-77.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-77.test.scm

Solution
:
    **TP proposed solution**
    
    Evaluate the conjuncts against the input frame, then join compatible output frames. Merge bindings by unification, including dependencies between variables, and discard conflicts. Fairly combine streams so an infinite set of candidates on one side does not starve the other. This avoids repeatedly scanning the database for each intermediate frame.
    
    ```scheme
    ::include{exercise-4-77.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    3
    ```

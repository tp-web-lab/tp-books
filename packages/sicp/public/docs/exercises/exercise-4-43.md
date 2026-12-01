---
math: latexmath
---

Title
: Exercise

Prompt
:
    Solve the following "Liars" puzzle (adapted from:tp-ref:{href="!sicp-index-f4b1d8485276a7b8" silent id="index-occ-2644"} :tp-ref:{href="@PHI34" label="Phillips 1934"}):
    
    > Alyssa, Cy, Eva, Lem, and Louis meet for a business lunch at SoSoService. Their meals arrive one after the other, a considerable time after they placed their orders. To entertain Ben, who expects them back at the office for a meeting, they decide to each make one true statement and one false statement about their orders:
    > - Alyssa: "Lem's meal arrived second. Mine arrived third."
    > - Cy: "Mine arrived first. Eva's arrived second."
    > - Eva: "Mine arrived third, and poor Cy's arrived last."
    > - Lem: "Mine arrived second. Louis's arrived fourth."
    > - Louis: "Mine arrived fourth. Alyssa's meal arrived first."
    > What was the real order in which the five diners received their meals?

Context
: [Original page](../25-4-3-variations-on-a-scheme-nondeterministic-computing.md)

Source
: [Editable project](exercise-4-43.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-43.test.scm

Solution
:
    **TP proposed solution**
    
    Assign distinct arrival positions 1…5 to the five diners. Encode “exactly one statement is true” as `(or (and p (not q)) (and q (not p)))`, for each diner’s two assertions. Filter permutations or use amb and require. This is exclusive-or, not ordinary or: accepting both statements would introduce spurious solutions.
    
    ```scheme
    ::include{exercise-4-43.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((3 5 2 1 4))
    ```

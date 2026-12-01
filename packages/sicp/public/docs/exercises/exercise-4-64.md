---
math: latexmath
---

Title
: Exercise

Prompt
:
    The following data base (see Genesis 4) traces the genealogy of the descendants of:tp-ref:{href="!sicp-index-ef51432249b44155" silent id="index-occ-2778"}:tp-ref:{href="!sicp-index-fd64731c387d7e22" silent id="index-occ-2779"} Ada back to Adam, by way of Cain:
    
    ```scheme
    (son Adam Cain)
    (son Cain Enoch)
    (son Enoch Irad)
    (son Irad Mehujael)
    (son Mehujael Methushael)
    (son Methushael Lamech)
    (wife Lamech Ada)
    (son Ada Jabal)
    (son Ada Jubal)
    ```
    
    Formulate rules such as "If *S* is the son of *F*, and *F* is the son of *G*, then *S* is the grandson of *G*" and "If *W* is the wife of *M*, and *S* is the son of *W*, then *S* is the son of *M*" (which was supposedly more true in biblical times than today) that will enable the query system to find the grandson of Cain; the sons of Lamech; the grandsons of Methushael. (See exercise 4.70 for some rules to deduce more complicated relationships.)

Context
: [Original page](../26-4-4-logic-programming.md)

Source
: [Editable project](exercise-4-64.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-64.test.scm

Solution
:
    **TP proposed solution**
    
    Define grandson(S,G) by son(S,F) and son(F,G), using the argument convention chosen in the database. Add a son relation through a wife’s children when the supplied genealogy records those children under the mother. Ensure that the direct facts and derived relation do not recursively call the same unrestricted rule without progress.
    
    ```scheme
    ::include{exercise-4-64.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((grandson Cain Irad))
    ```

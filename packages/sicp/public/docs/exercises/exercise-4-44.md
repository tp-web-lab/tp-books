---
math: latexmath
---

Title
: Exercise

Prompt
:
    Use the `amb` evaluator to solve the following puzzle (adapted from:tp-ref:{href="!sicp-index-f4b1d8485276a7b8" silent id="index-occ-2645"} :tp-ref:{href="@PHI61" label="Phillips 1961"}):
    
    > Alyssa, Ben, Cy, Eva, and Louis each pick a different chapter of SICP JS and solve all the exercises in that chapter. Louis solves the exercises in the "Functions" chapter, Alyssa the ones in the "Data" chapter, and Cy the ones in the "State" chapter. They decide to check each other's work, and Alyssa volunteers to check the exercises in the "Meta" chapter. The exercises in the "Register Machines" chapter are solved by Ben and checked by Louis. The person who checks the exercises in the "Functions" chapter solves the exercises that are checked by Eva. Who checks the exercises in the "Data" chapter?
    
    Try to write the program so that it runs efficiently (see exercise 4.41). Also determine how many solutions there are if we are not told that Alyssa checks the exercises in the "Meta" chapter.

Context
: [Original page](../25-4-3-variations-on-a-scheme-nondeterministic-computing.md)

Source
: [Editable project](exercise-4-44.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-44.test.scm

Solution
:
    **TP proposed solution**
    
    Represent each person’s chosen and completed chapter, with all-different restrictions and the explicit clues from the statement. Search finite permutations and require each clue, including the relation between a person and the chapter completed by another. To answer the modified version, remove only the specified clue and enumerate the remaining solutions; do not reuse the unique answer of the more constrained puzzle.
    
    ```scheme
    ::include{exercise-4-44.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (((meta data functions state machines)) 2)
    ```

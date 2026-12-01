---
math: latexmath
---

Title
: Exercise

Prompt
:
    Redesign the query language as a:tp-ref:{href="!sicp-index-6d2ac89ca99bf67f" silent id="index-occ-2956"} nondeterministic program to be implemented using the evaluator of section 4.3, rather than as a stream process. In this approach, each query will produce a single answer (rather than the stream of all answers) and the user can type `try-again` to see more answers. You should find that much of the mechanism we built in this section is subsumed by nondeterministic search and backtracking. You will probably also find, however, that your new query language has subtle differences in behavior from the one implemented here. Can you find examples that illustrate this difference?

Context
: [Original page](../26-4-4-logic-programming.md)

Source
: [Editable project](exercise-4-79.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-79.test.scm

Solution
:
    **TP proposed solution**
    
    Use amb to choose matching assertions or rules, unify their conclusions with the current query/frame, and recurse through rule bodies. Conjunction threads frames, disjunction creates choices, and failure backtracks. Keep variable renaming for each rule application. Pure depth-first amb search can lose the stream system’s fairness, so a scheduler or bounded search is needed for infinite branches.
    
    ```scheme
    ::include{exercise-4-79.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    3
    ```

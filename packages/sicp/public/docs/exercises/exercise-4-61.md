---
math: latexmath
---

Title
: Exercise

Prompt
:
    By giving the query:tp-ref:{href="!sicp-index-14e49020aaf0de16" silent id="index-occ-2771"}
    
    ```scheme
    (lives-near ?person (Hacker Alyssa P))
    ```
    
    Alyssa P. Hacker is able to find people who live near her, with whom she can ride to work. On the other hand, when she tries to find all pairs of people who live near each other by querying
    
    ```scheme
    (lives-near ?person-1 ?person-2)
    ```
    
    she notices that each pair of people who live near each other is listed twice; for example,
    
    ```scheme
    (lives-near (Hacker Alyssa P) (Fect Cy D))
    (lives-near (Fect Cy D) (Hacker Alyssa P))
    ```
    
    Why does this happen? Is there a way to find a list of people who live near each other, in which each pair appears only once? Explain.

Context
: [Original page](../26-4-4-logic-programming.md)

Source
: [Editable project](exercise-4-61.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-61.test.scm

Solution
:
    **TP proposed solution**
    
    The rule finds ordered pairs, so each neighboring pair occurs in both directions. Add a deterministic total-order predicate on names and require person1<person2, after both are bound. This selects one orientation without discarding distinct neighbors. The ordering predicate must handle the database’s structured names.
    
    ```scheme
    ::include{exercise-4-61.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    4
    ```

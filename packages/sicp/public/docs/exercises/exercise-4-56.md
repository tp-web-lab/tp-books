---
math: latexmath
---

Title
: Exercise

Prompt
:
    Give simple queries that retrieve the following information from the data base:
    a. all people supervised by Ben Bitdiddle;
    b. the names and jobs of all people in the accounting division;
    c. the names and addresses of all people who live in Slumerville.

Context
: [Original page](../26-4-4-logic-programming.md)

Source
: [Editable project](exercise-4-56.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-56.test.scm

Solution
:
    **TP proposed solution**
    
    Use `(supervisor ?person (Bitdiddle Ben))`; `(job ?person (accounting . ?role))`; and `(address ?person (Slumerville . ?rest))`, with the locality spelling in the supplied database. The dotted tail matches the remainder of each structured field.
    
    ```scheme
    ::include{exercise-4-56.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (3 2 3)
    ```

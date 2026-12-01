---
math: latexmath
---

Title
: Exercise

Prompt
:
    Formulate compound queries that retrieve the following information:
    a. the names of all people who are supervised by Ben Bitdiddle, together with their addresses;
    b. all people whose salary is less than Ben Bitdiddle's, together with their salary and Ben Bitdiddle's salary;
    c. all people who are supervised by someone who is not in the computer division, together with the supervisor's name and job.

Context
: [Original page](../26-4-4-logic-programming.md)

Source
: [Editable project](exercise-4-57.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-57.test.scm

Solution
:
    **TP proposed solution**
    
    Join supervisor with address on the person variable. For salary, bind Ben’s salary and another employee’s salary before a lisp-value comparison. For a supervisor outside computing, bind the supervisor and that supervisor’s job, then negate a computing-division pattern. Negation is a filter on already sufficiently bound variables, not constructive inequality.
    
    ```scheme
    ::include{exercise-4-57.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (3 6 4)
    ```

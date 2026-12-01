---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define a rule that says that a person is a "big shot" in a division if the person works in the division but does not have a supervisor who works in the division.

Context
: [Original page](../26-4-4-logic-programming.md)

Source
: [Editable project](exercise-4-59.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-59.test.scm

Solution
:
    **TP proposed solution**
    
    A big shot has a job in a division and no supervisor with a job in that same division. Bind the employee and division first, then negate the joined supervisor/job condition. Employees with no supervisor also satisfy this formulation.
    
    ```scheme
    ::include{exercise-4-59.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    3
    ```

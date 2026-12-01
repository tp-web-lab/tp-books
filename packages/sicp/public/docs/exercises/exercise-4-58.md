---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define a rule that says that person 1 can replace person 2 if either person 1 does the same job as person 2 or someone who does person 1's job can also do person 2's job, and if person 1 and person 2 are not the same person. Using your rule, give queries that find the following:
    a. all people who can replace Cy D. Fect;
    b. all people who can replace someone who is being paid more than they are, together with the two salaries.

Context
: [Original page](../26-4-4-logic-programming.md)

Source
: [Editable project](exercise-4-58.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-58.test.scm

Solution
:
    **TP proposed solution**
    
    Define can-replace by joining both jobs, requiring either the same job or a can-do-job relationship from the first job to the second, and excluding identical people with not/same. The lower-paid replacement query additionally joins both salaries and compares them after binding. Keep the direction of can-do-job consistent with who can perform whose job.
    
    ```scheme
    ::include{exercise-4-58.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (2 1 1)
    ```

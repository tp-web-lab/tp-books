---
math: latexmath
---

Title
: Exercise

Prompt
:
    Beginning with the data base and the rules you formulated in exercise 4.64, devise a rule for adding "greats" to a grandson relationship. This should enable the system to deduce that Irad is the great-grandson of Adam, or that Jabal and Jubal are the great-great-great-great-great-grandsons of Adam. (Hint: Represent the fact about Irad, for example, as `((great grandson) Adam Irad)`. Write rules that determine if a list ends in the word `grandson`. Use this to express a rule that allows one to derive the relationship `((great . ?rel) ?x ?y)`, where `?rel` is a list ending in `grandson`.) Check your rules on queries such as `((great grandson) ?g ?ggs)` and `(?relationship Adam Irad)`.

Context
: [Original page](../26-4-4-logic-programming.md)

Source
: [Editable project](exercise-4-70.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-70.test.scm

Solution
:
    **TP proposed solution**
    
    Represent the relationship name as a list. A base grandson relation provides two parent links; a rule for `(great . relation)` adds one son link and recursively applies relation. Restrict the final relation to grandson and thread the intermediate person consistently. Queries can then ask for the relation list as well as the people.
    
    ```scheme
    ::include{exercise-4-70.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (((great grandson) Adam Irad))
    ```

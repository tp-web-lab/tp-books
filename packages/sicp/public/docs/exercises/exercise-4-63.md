---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define rules to implement the:tp-ref:{href="!sicp-index-4cd48d1c1a592b5a" silent id="index-occ-2777"} `last-pair` operation of exercise 2.17, which returns a list containing the last element of a nonempty list. Check your rules on queries such as `(last-pair (3) ?x)`, `(last-pair (1 2 3) ?x)`, and `(last-pair (2 ?x) (3))`. Do your rules work correctly on queries such as `(last-pair ?x (3))`?

Context
: [Original page](../26-4-4-logic-programming.md)

Source
: [Editable project](exercise-4-63.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-63.test.scm

Solution
:
    **TP proposed solution**
    
    The base rule is `(last-pair (?x) (?x))`; the recursive rule reduces `(last-pair (?head . ?tail) ?last)` to `(last-pair ?tail ?last)`. Forward queries terminate on finite lists. Asking for all lists with a given last item yields infinitely many answers and needs fair enumeration.
    
    ```scheme
    ::include{exercise-4-63.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((last-pair (1 2 3) (3)))
    ```

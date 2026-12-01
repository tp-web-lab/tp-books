---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define rules to implement the:tp-ref:{href="!sicp-index-e0354754fd401ad1" silent id="index-occ-2851"} `reverse` operation of exercise 2.18, which returns a list containing the same elements as a given list in reverse order. (Hint: Use `append-to-form`.) Can your rules answer both `(reverse (1 2 3) ?x)` and `(reverse ?x (1 2 3))`?

Context
: [Original page](../26-4-4-logic-programming.md)

Source
: [Editable project](exercise-4-69.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-69.test.scm

Solution
:
    **TP proposed solution**
    
    Use a base rule for the empty list. Recursively reverse the tail and append the singleton head with append-to-form. With an already known first list, this gives its reverse. Running the relation backward can diverge under depth-first rule order because infinitely many candidate tails are explored; a bounded length or a more symmetric relational strategy improves that mode.
    
    ```scheme
    ::include{exercise-4-69.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((reverse-list (a b c) (c b a)))
    ```

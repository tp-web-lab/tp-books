---
math: latexmath
---

Title
: Exercise

Prompt
:
    Implement for the query language a:tp-ref:{href="!sicp-index-5d4668c4222ca1eb" silent id="index-occ-2945"}:tp-ref:{href="!sicp-index-dd1073c04eeb6892" silent id="index-occ-2946"}:tp-ref:{href="!sicp-index-287ad31db7c187ca" silent id="index-occ-2947"} new special form called `unique`.`Unique` should succeed if there is precisely one item in the data base satisfying a specified query. For example,
    
    ```scheme
    (unique (job ?x (computer wizard)))
    ```
    
    should print the one-item stream
    
    ```scheme
    (unique (job (Bitdiddle Ben) (computer wizard)))
    ```
    
    since Ben is the only computer wizard, and
    
    ```scheme
    (unique (job ?x (computer programmer)))
    ```
    
    should print the empty stream, since there is more than one computer programmer. Moreover,
    
    ```scheme
    (and (job ?x ?j) (unique (job ?anyone ?j)))
    ```
    
    should list all the jobs that are filled by only one person, and the people who fill them.
    
    There are two parts to implementing `unique`. The first is to write a procedure that handles this special form, and the second is to make `qeval` dispatch to that procedure. The second part is trivial, since `qeval` does its dispatching in a data-directed way. If your procedure is called `uniquely-asserted`, all you need to do is
    
    ```scheme
    (put 'unique 'qeval uniquely-asserted)
    ```
    
    and `qeval` will dispatch to this procedure for every query whose `type`(`car`) is the symbol`unique`.
    
    The real problem is to write the procedure`uniquely-asserted`. This should take as input the `contents`(`cdr`) of the `unique` query, together with a stream of frames. For each frame in the stream, it should use `qeval` to find the stream of all extensions to the frame that satisfy the given query. Any stream that does not have exactly one item in it should be eliminated. The remaining streams should be passed back to be accumulated into one big stream that is the result of the `unique` query. This is similar to the implementation of the `not`special form.
    
    Test your implementation by forming a query that lists all people who supervise precisely one person.

Context
: [Original page](../26-4-4-logic-programming.md)

Source
: [Editable project](exercise-4-76.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-76.test.scm

Solution
:
    **TP proposed solution**
    
    Evaluate the subquery separately for each input frame. Fail on an empty result stream; retain its sole result frame only when the rest is empty; fail when a second result is found. Proving uniqueness can diverge if the search for a second result diverges, even when only one answer is ever produced.
    
    ```scheme
    ::include{exercise-4-76.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 0)
    ```

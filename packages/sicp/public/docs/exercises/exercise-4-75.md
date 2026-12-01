---
math: latexmath
---

Title
: Exercise

Prompt
:
    Alyssa P. Hacker proposes to use a simpler version of:tp-ref:{href="!sicp-index-f24fe22d89aed803" silent id="index-occ-2944"} `stream-flatmap` in `negate`, `lisp-value`, and `find-assertions`. She observes that the procedure that is mapped over the frame stream in these cases always produces either the empty stream or a singleton stream, so no interleaving is needed when combining these streams.
    a. Fill in the missing expressions in Alyssa's program.
    
    ```scheme
    (define (simple-stream-flatmap proc s)
      (simple-flatten (stream-map proc s)))
    
    (define (simple-flatten stream)
      (stream-map ??
                  (stream-filter ?? stream)))
    ```
    
    b. Does the query system's behavior change if we change it in this way?

Context
: [Original page](../26-4-4-logic-programming.md)

Source
: [Editable project](exercise-4-75.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-75.test.scm

Solution
:
    **TP proposed solution**
    
    Map the procedure over frames, remove empty result streams, and extract the sole frame from each remaining stream. This replaces general flatten/interleave only because each mapped result contains at most one frame. The property holds for these filters and individual fact matches, but not for arbitrary recursive rules.
    
    ```scheme
    ::include{exercise-4-75.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    1
    ```

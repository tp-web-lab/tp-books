---
math: latexmath
---

Title
: Exercise

Prompt
:
    Ben has been:tp-ref:{href="!sicp-index-5d4668c4222ca1eb" silent id="index-occ-2848"} generalizing the query system to provide statistics about the company. For example, to find the total salaries of all the computer programmers one will be able to say
    
    ```scheme
    (sum ?amount
         (and (job ?x (computer programmer))
              (salary ?x ?amount)))
    ```
    
    In general, Ben's new system allows expressions of the form
    
    (accumulation-function variable :latexmath:`\langle query` :latexmath:`pattern\rangle`)
    
    where `accumulation-function` can be things like `sum`, `average`, or `maximum`. Ben reasons that it should be a cinch to implement this. He will simply feed the query pattern to `qeval`. This will produce a stream of frames. He will then pass this stream through a mapping function that extracts the value of the designated variable from each frame in the stream and feed the resulting stream of values to the accumulation function. Just as Ben completes the implementation and is about to try it out, Cy walks by, still puzzling over the `wheel` query result in exercise 4.66. When Cy shows Ben the system's response, Ben groans, "Oh, no, my simple accumulation scheme won't work!"
    
    What has Ben just realized? Outline a method he can use to salvage the situation.

Context
: [Original page](../26-4-4-logic-programming.md)

Source
: [Editable project](exercise-4-67.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-67.test.scm

Solution
:
    **TP proposed solution**
    
    Aggregation must operate on distinct projected tuples, not on proof paths. For total salary, deduplicate employees (or employee/salary tuples) before summing; two employees with equal salaries are still two different records. Track the projection key used by each aggregation rather than globally suppressing equal numeric values.
    
    ```scheme
    ::include{exercise-4-67.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    458000
    ```

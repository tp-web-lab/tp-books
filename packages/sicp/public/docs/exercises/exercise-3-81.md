---
math: latexmath
---

Title
: Exercise

Prompt
:
    Exercise 3.6 discussed generalizing the random-number generator to allow one to:tp-ref:{href="!sicp-index-d3c07f057efcf609" silent id="index-occ-2241"} reset the random-number sequence so as to produce repeatable sequences of "random" numbers. Produce a stream formulation of this same generator that operates on an input stream of requests to `generate` a new random number or to `reset` the sequence to a specified value and that produces the desired stream of random numbers. Don't use assignment in your solution.

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.81: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.81: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-81.test.scm

Solution
:
    **TP proposed solution**
    
    Consume a stream of requests, each either generate or a reset carrying its seed. Thread the generator state through the stream recursion; generate emits the next state, reset replaces it. Specify whether a reset itself emits its seed or only affects the next generated value, and compare sequences after the same reset.
    
    ```scheme
    ::include{exercise-3-81.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```

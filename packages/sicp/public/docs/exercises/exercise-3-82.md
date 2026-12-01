---
math: latexmath
---

Title
: Exercise

Prompt
:
    Redo exercise 3.5 on:tp-ref:{href="!sicp-index-5c595eddec410837" silent id="index-occ-2242"}:tp-ref:{href="!sicp-index-b7b22b26abe8970c" silent id="index-occ-2243"}:tp-ref:{href="!sicp-index-f68601798aba066a" silent id="index-occ-2244"} Monte Carlo integration in terms of streams. The stream version of `estimate-integral` will not have an argument telling how many trials to perform. Instead, it will produce a stream of estimates based on successively more trials.

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.82: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.82: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-82.test.scm

Solution
:
    **TP proposed solution**
    
    Generate an infinite stream of independent random points and map the region predicate to booleans. Maintain cumulative successes and trials to emit successive success fractions, then multiply each by rectangle area. No fixed trial-count parameter is needed; stream-ref selects an estimate at a chosen sample count.
    
    ```scheme
    ::include{exercise-3-82.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```

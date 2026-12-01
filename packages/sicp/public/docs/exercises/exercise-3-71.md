---
math: latexmath
---

Title
: Exercise

Prompt
:
    Numbers that can be expressed as the sum of two cubes in more than one way are sometimes called:tp-ref:{href="!sicp-index-ba36e1af08cc9103" silent id="index-occ-2169"} *Ramanujan numbers*, in honor of the mathematician Srinivasa Ramanujan.:tp-ref:{href="^3-71"} Ordered streams of pairs provide an elegant solution to the problem of computing these numbers. To find a number that can be written as the sum of two cubes in two different ways, we need only generate the stream of pairs of integers :latexmath:`(i,j)` weighted according to the sum :latexmath:`i^3 + j^3` (see exercise 3.70), then search the stream for two consecutive pairs with the same weight. Write a procedure to generate the Ramanujan numbers. The first such number is 1,729. What are the next five?

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.71: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.71: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-71.test.scm

Solution
:
    **TP proposed solution**
    
    Enumerate weighted pairs i≤j with weight i³+j³. Group consecutive pairs having the same weight; emit a weight with at least two different representations once, together with its pairs. The first value is 1729 from (1,12) and (9,10). Grouping, rather than only inspecting a sliding pair, avoids duplicates for three or more representations.
    
    ```scheme
    ::include{exercise-3-71.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    1729
    ```

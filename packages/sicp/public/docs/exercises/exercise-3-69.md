---
math: latexmath
---

Title
: Exercise

Prompt
:
    Write a procedure`triples` that takes three infinite streams, :latexmath:`S`, :latexmath:`T`, and :latexmath:`U`, and produces the stream of triples :latexmath:`(S_i,T_j,U_k)` such that :latexmath:`i \leq j \leq k`. Use `triples` to generate the stream of all:tp-ref:{href="!sicp-index-46a83710af3790e4" silent id="index-occ-2166"} Pythagorean triples of positive integers, i.e., the triples :latexmath:`(i,j,k)` such that :latexmath:`i \leq j` and :latexmath:`i^2 + j^2 =k^2`.

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.69: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.69: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-69.test.scm

Solution
:
    **TP proposed solution**
    
    After (S0,T0,U0), interleave triples beginning with S0 paired with the remaining ordered pairs from T,U, and triples of the three tails. Preserve i≤j≤k by the chosen pair generator. Filter triples with i²+j²=k² to obtain Pythagorean triples; an unfair nested traversal would never reach larger leading indices.
    
    ```scheme
    ::include{exercise-3-69.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((3 4 5))
    ```

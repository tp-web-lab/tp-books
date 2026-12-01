---
math: latexmath
---

Title
: Exercise

Prompt
:
    It would be nice to be able to generate:tp-ref:{href="!sicp-index-52d4bc0a77128a44" silent id="index-occ-2167"} streams in which the pairs appear in some useful order, rather than in the order that results from an *ad hoc* interleaving process. We can use a technique similar to the `merge`procedure of exercise 3.56, if we define a way to say that one pair of integers is "less than" another. One way to do this is to define a "weighting function":latexmath:`W(i,j)` and stipulate that :latexmath:`(i_1,j_1)` is less than :latexmath:`(i_2,j_2)` if :latexmath:`W(i_1,j_1) < W(i_2,j_2)`. Write a:tp-ref:{href="!sicp-index-b286c375ef558be0" silent id="index-occ-2168"} procedure `merge-weighted` that is like `merge`, except that `merge-weighted` takes an additional argument `weight`, which is a procedure that computes the weight of a pair, and is used to determine the order in which elements should appear in the resulting merged stream.:tp-ref:{href="^3-70"} Using this, generalize `pairs` to a procedure `weighted-pairs` that takes two streams, together with a procedure that computes a weighting function, and generates the stream of pairs, ordered according to weight. Use your procedure to generate
    a. the stream of all pairs of positive integers :latexmath:`(i,j)` with :latexmath:`i \leq j` ordered according to the sum :latexmath:`i + j`
    b. the stream of all pairs of positive integers :latexmath:`(i,j)` with :latexmath:`i \leq j`, where neither :latexmath:`i` nor :latexmath:`j` is divisible by 2, 3, or 5, and the pairs are ordered according to the sum :latexmath:`2 i + 3 j + 5 i j`.

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.70: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.70: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-70.test.scm

Solution
:
    **TP proposed solution**
    
    merge-weighted compares the supplied weights instead of numeric heads. On equal weights, retain both distinct pairs and advance both streams, because equal weights need not mean equal pairs. weighted-pairs follows the ordinary pairs decomposition and merges by weight. For part (a) use i+j; for part (b) filter out integers divisible by 2,3,5 and use 2i+3j+5ij.
    
    ```scheme
    ::include{exercise-3-70.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((1 1) (1 7) (1 11))
    ```

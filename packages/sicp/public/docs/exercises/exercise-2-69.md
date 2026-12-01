---
math: latexmath
---

Title
: Exercise

Prompt
:
    The following procedure takes as its argument a list of symbol-frequency pairs (where no symbol appears in more than one pair) and generates a Huffman encoding tree according to the Huffman algorithm.:tp-ref:{href="!sicp-index-a0331964063ffa56" silent id="index-occ-1236"}
    
    ```scheme
    (define (generate-huffman-tree pairs)
      (successive-merge (make-leaf-set pairs)))
    ```
    
    `Make-leaf-set` is the procedure given above that transforms the list of pairs into an ordered set of leaves. `Successive-merge` is the procedure you must write, using `make-code-tree` to successively merge the smallest-weight elements of the set until there is only one element left, which is the desired Huffman tree. (This procedure is slightly tricky, but not really complicated. If you find yourself designing a complex procedure, then you are almost certainly doing something wrong. You can take significant advantage of the fact that we are using an ordered set representation.)

Context
: [Original page](../13-2-3-symbolic-data.md)

Program
:
    ```scheme
    ; Exercise 2.69: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (generate-huffman-tree pairs)
    ;   (successive-merge (make-leaf-set pairs)))
    
    (define (run-exercise)
      (error "Exercise 2.69: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-69.test.scm

Solution
:
    **TP proposed solution**
    
    Repeatedly remove the two least-weight trees, combine them with make-code-tree, and insert the result back into the ordered forest with adjoin-set. Stop at a singleton; reject an empty forest. Combining the two smallest weights is the Huffman greedy step.
    
    ```scheme
    ::include{exercise-2-69.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (A D A B B C A)
    ```

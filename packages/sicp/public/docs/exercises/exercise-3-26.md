---
math: latexmath
---

Title
: Exercise

Prompt
:
    To search a table as implemented above, one needs to scan through the list of records. This is basically the unordered list representation of section 2.3.3. For large tables, it may be more efficient to structure the table in a different manner. Describe a table implementation where the (key, value) records are organized using a:tp-ref:{href="!sicp-index-834a89196ac2e6a3" silent id="index-occ-1796"}:tp-ref:{href="!sicp-index-88d54450c5c2eb65" silent id="index-occ-1797"} binary tree, assuming that keys can be ordered in some way (e.g., numerically or alphabetically). (Compare exercise 2.66 of chapter 2.)

Context
: [Original page](../19-3-3-modeling-with-mutable-data.md)

Program
:
    ```scheme
    ; Exercise 3.26: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.26: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-26.test.scm

Solution
:
    **TP proposed solution**
    
    Replace each linear subtable by a binary search tree whose nodes contain key, record and left/right children. Lookup and insertion compare keys and descend accordingly; updates replace only the value. A total ordering on keys is required. Balanced trees give logarithmic height; ordinary unbalanced insertion does not guarantee it.
    
    ```scheme
    ::include{exercise-3-26.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (b #f)
    ```

---
math: latexmath
---

Title
: Exercise

Prompt
:
    Make changes to the square limit of `wave` shown in figure 2.9 by working at each of the levels described above. In particular:
    a. Add some segments to the primitive `wave` painter of exercise 2.49 (to add a smile, for example).
    b. Change the pattern constructed by `corner-split` (for example, by using only one copy of the `up-split` and `right-split` images instead of two).
    c. Modify the version of:tp-ref:{href="!sicp-index-ab567c072e94d308" silent id="index-occ-1071"} `square-limit` that uses:tp-ref:{href="!sicp-index-3bbb1dc74081be24" silent id="index-occ-1072"} `square-of-four` so as to assemble the corners in a different pattern. (For example, you might make the big Mr. Rogers look outward from each corner of the square.)

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.52: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.52: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-52.test.scm

Solution
:
    **TP proposed solution**
    
    Add the smile as short segments in the wave painter’s unit coordinates. In corner-split, replace each duplicated smaller top/right group by one copy, preserving the recursive corner. In square-limit, alter the rotations/reflections passed to square-of-four, for example exchanging flip-vert and identity to change outward-facing corners. These are independent modifications at the primitive, recursive-combination and global-symmetry layers.
    
    ```scheme
    ::include{exercise-2-52.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```

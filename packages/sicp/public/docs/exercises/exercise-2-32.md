---
math: latexmath
---

Title
: Exercise

Prompt
:
    We can represent a:tp-ref:{href="!sicp-index-6533ef9fc350dc7a" silent id="index-occ-0930"} set as a list of distinct elements, and we can represent the set of all subsets of the set as a list of lists. For example, if the set is `(1 2 3)`, then the set of all subsets is `(() (3) (2) (2 3) (1) (1 3) (1 2) (1 2 3))`. Complete the following definition of a procedure that generates the set of subsets of a set and give a clear explanation of why it works::tp-ref:{href="!sicp-index-9846aed05d5337bd" silent id="index-occ-0931"}
    
    ```scheme
    (define (subsets s)
      (if (null? s)
        (list nil)
        (let ((rest (subsets (cdr s))))
          (append rest (map ?? rest)))))
    ```

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.32: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (subsets s)
    ;   (if (null? s)
    ;     (list nil)
    ;     (let ((rest (subsets (cdr s))))
    ;       (append rest (map ?? rest)))))
    
    (define (run-exercise)
      (error "Exercise 2.32: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-32.test.scm

Solution
:
    **TP proposed solution**
    
    The empty set has the single subset `()`, represented as `(list (list))`. For a nonempty set, recursively obtain subsets of the tail; append these to a mapped copy that conses the first element onto each subset. Every subset either contains that element or does not, so there are 2^n subsets.
    
    ```scheme
    ::include{exercise-2-32.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (() (3) (2) (2 3) (1) (1 3) (1 2) (1 2 3))
    ```

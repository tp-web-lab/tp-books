---
math: latexmath
---

Title
: Exercise

Prompt
:
    A binary:tp-ref:{href="!sicp-index-e2741e9e2a2caa98" silent id="index-occ-0919"} mobile consists of two branches, a left branch and a right branch. Each branch is a rod of a certain length, from which hangs either a weight or another binary mobile. We can represent a binary mobile using compound data by constructing it from two branches (for example, using `list`):
    
    ```scheme
    (define (make-mobile left right)
      (list left right))
    ```
    
    A branch is constructed from a `length` (which must be a number) together with a `structure`, which may be either a number (representing a simple weight) or another mobile:
    
    ```scheme
    (define (make-branch length structure)
      (list length structure))
    ```
    
    a. Write the corresponding selectors `left-branch` and `right-branch`, which return the branches of a mobile, and `branch-length` and `branch-structure`, which return the components of a branch.
    b. Using your selectors, define a procedure`total-weight` that returns the total weight of a mobile.
    c. A mobile is said to be:tp-ref:{href="!sicp-index-c308d82f7adaba3c" silent id="index-occ-0920"} *balanced* if the torque applied by its top-left branch is equal to that applied by its top-right branch (that is, if the length of the left rod multiplied by the weight hanging from that rod is equal to the corresponding product for the right side) and if each of the submobiles hanging off its branches is balanced. Design a predicate that tests whether a binary mobile is balanced.
    d. Suppose we change the representation of mobiles so that the constructors are
    
    ```scheme
    (define (make-mobile left right)
      (cons left right))
    
    (define (make-branch length structure)
      (cons length structure))
    ```
    
    How much do you need to change your programs to convert to the new representation?

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.29: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (make-mobile left right)
    ;   (list left right))
    ;
    ; (define (make-branch length structure)
    ;   (list length structure))
    ;
    ; (define (make-mobile left right)
    ;   (cons left right))
    ; 
    ; (define (make-branch length structure)
    ;   (cons length structure))
    
    (define (run-exercise)
      (error "Exercise 2.29: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-29.test.scm

Solution
:
    **TP proposed solution**
    
    With list constructors, selectors use car and cadr. Total weight is a number for a weight, or the sum of the two branch weights for a mobile. A mobile is balanced iff its two torques (branch length times branch weight) agree and both submobiles are balanced. When constructors switch from list to cons, change only the second-field selectors from cadr to cdr.
    
    ```scheme
    ::include{exercise-2-29.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (5 #t)
    ```

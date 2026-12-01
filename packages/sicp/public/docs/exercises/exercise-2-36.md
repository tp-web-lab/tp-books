---
math: latexmath
---

Title
: Exercise

Prompt
:
    The procedure`accumulate-n` is similar to `accumulate` except that it takes as its third argument a sequence of sequences, which are all assumed to have the same number of elements. It applies the designated accumulation procedure to combine all the first elements of the sequences, all the second elements of the sequences, and so on, and returns a sequence of the results. For instance, if `s` is a sequence containing four sequences
    
    ```scheme
    ((1 2 3) (4 5 6) (7 8 9) (10 11 12))
    ```
    
    then the value of `(accumulate-n + 0 s)` should be the sequence `(22 26 30)`. Fill in the missing expressions in the following definition of `accumulate-n`::tp-ref:{href="!sicp-index-9b7402968cd7429c" silent id="index-occ-0971"}
    
    ```scheme
    (define (accumulate-n op init seqs)
      (if (null? (car seqs))
         nil
         (cons (accumulate op init ??)
               (accumulate-n op init ??))))
    ```

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.36: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; ((1 2 3) (4 5 6) (7 8 9) (10 11 12))
    ;
    ; (define (accumulate-n op init seqs)
    ;   (if (null? (car seqs))
    ;      nil
    ;      (cons (accumulate op init ??)
    ;            (accumulate-n op init ??))))
    
    (define (run-exercise)
      (error "Exercise 2.36: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-36.test.scm

Solution
:
    **TP proposed solution**
    
    When the first sequence is empty return the empty list. Cons `(accumulate op init (map car seqs))` onto `(accumulate-n op init (map cdr seqs))`. Require a nonempty collection of equally long sequences, or handle the empty collection explicitly.
    
    ```scheme
    ::include{exercise-2-36.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (22 26 30)
    ```

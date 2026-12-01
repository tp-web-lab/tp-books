---
math: latexmath
---

Title
: Exercise

Prompt
:
    Fill in the missing expressions to complete the following definitions of some basic list-manipulation operations as accumulations::tp-ref:{href="!sicp-index-a3f848149cd6496c" silent id="index-occ-0957"}:tp-ref:{href="!sicp-index-0854b668c2a72080" silent id="index-occ-0958"}:tp-ref:{href="!sicp-index-cf81f50863b07d6c" silent id="index-occ-0959"}
    
    ```scheme
    (define (map p sequence)
      (accumulate (lambda (x y) ??) nil sequence))
    
    (define (append seq1 seq2)
      (accumulate cons ?? ??))
    
    (define (length sequence)
      (accumulate ?? 0 sequence))
    ```

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.33: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (map p sequence)
    ;   (accumulate (lambda (x y) ??) nil sequence))
    ; 
    ; (define (append seq1 seq2)
    ;   (accumulate cons ?? ??))
    ; 
    ; (define (length sequence)
    ;   (accumulate ?? 0 sequence))
    
    (define (run-exercise)
      (error "Exercise 2.33: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-33.test.scm

Solution
:
    **TP proposed solution**
    
    For map use `(lambda (x y) (cons (p x) y))` with the empty list. For append use cons with seq2 as the initial value and seq1 as the sequence. For length use `(lambda (x y) (+ 1 y))` with 0. These are right-fold definitions.
    
    ```scheme
    ::include{exercise-2-33.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((1 4 9) (a b c) 3)
    ```

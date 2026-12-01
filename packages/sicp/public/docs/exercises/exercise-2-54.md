---
math: latexmath
---

Title
: Exercise

Prompt
:
    Two lists are said to be:tp-ref:{href="!sicp-index-a9f5e99aa7df4126" silent id="index-occ-1098"}:tp-ref:{href="!sicp-index-36fc17979c5fb56b" silent id="index-occ-1099"}:tp-ref:{href="!sicp-index-d0b53c7c480fa1ba" silent id="index-occ-1100"} `equal?` if they contain equal elements arranged in the same order. For example,
    
    ```scheme
    (equal? '(this is a list) '(this is a list))
    ```
    
    is true, but
    
    ```scheme
    (equal? '(this is a list) '(this (is a) list))
    ```
    
    is false. To be more precise, we can define `equal?` recursively in terms of the basic `eq?` equality of symbols by saying that `a` and `b` are `equal?` if they are both symbols and the symbols are `eq?`, or if they are both lists such that `(car a)` is `equal?` to `(car b)` and `(cdr a)` is `equal?` to `(cdr b)`. Using this idea, implement `equal?` as a procedure.:tp-ref:{href="^2-36"}

Context
: [Original page](../13-2-3-symbolic-data.md)

Program
:
    ```scheme
    ; Exercise 2.54: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (equal? '(this is a list) '(this is a list))
    ;
    ; (equal? '(this is a list) '(this (is a) list))
    
    (define (run-exercise)
      (error "Exercise 2.54: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-54.test.scm

Solution
:
    **TP proposed solution**
    
    If both arguments are pairs, recursively compare their cars and cdrs; if only one is a pair return false; otherwise use eq? for the symbols assumed by the exercise. Handle null by eq? as well. This definition targets the book’s symbol/list domain; it is not a replacement for a general Scheme equal? on arbitrary numeric or cyclic objects.
    
    ```scheme
    ::include{exercise-2-54.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (#t #f)
    ```

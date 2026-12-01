---
math: latexmath
---

Title
: Exercise

Prompt
:
    A famous problem, first raised by:tp-ref:{href="!sicp-index-4d63955f30bc181e" silent id="index-occ-2108"} R. Hamming, is to enumerate, in ascending order with no repetitions, all positive integers with no prime factors other than 2, 3, or 5. One obvious way to do this is to simply test each integer in turn to see whether it has any factors other than 2, 3, and 5. But this is very inefficient, since, as the integers get larger, fewer and fewer of them fit the requirement. As an alternative, let us call the required stream of numbers `S` and notice the following facts about it.
    - `S` begins with 1.
    - The elements of `(scale-stream S 2)` are also elements of `S`.
    - The same is true for `(scale-stream S 3)` and `(scale-stream S 5)`.
    - These are all the elements of `S`.
    Now all we have to do is combine elements from these sources. For this we define a procedure:tp-ref:{href="!sicp-index-52d4bc0a77128a44" silent id="index-occ-2109"}`merge` that combines two ordered streams into one ordered result stream, eliminating repetitions::tp-ref:{href="!sicp-index-39c596909e5372a8" silent id="index-occ-2110"}
    
    ```scheme
    (define (merge s1 s2)
      (cond ((stream-null? s1) s2)
            ((stream-null? s2) s1)
            (else
             (let ((s1car (stream-car s1))
                   (s2car (stream-car s2)))
               (cond ((< s1car s2car)
                      (cons-stream s1car (merge (stream-cdr s1) s2)))
                     ((> s1car s2car)
                      (cons-stream s2car (merge s1 (stream-cdr s2))))
                     (else
                      (cons-stream s1car
                                   (merge (stream-cdr s1)
                                          (stream-cdr s2)))))))))
    ```
    
    Then the required stream may be constructed with `merge`, as follows:
    
    ```scheme
    (define S (cons-stream 1 (merge ?? ??)))
    ```
    
    Fill in the missing expressions in the places marked &lt;??&gt; above.

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.56: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (merge s1 s2)
    ;   (cond ((stream-null? s1) s2)
    ;         ((stream-null? s2) s1)
    ;         (else
    ;          (let ((s1car (stream-car s1))
    ;                (s2car (stream-car s2)))
    ;            (cond ((< s1car s2car)
    ;                   (cons-stream s1car (merge (stream-cdr s1) s2)))
    ;                  ((> s1car s2car)
    ;                   (cons-stream s2car (merge s1 (stream-cdr s2))))
    ;                  (else
    ;                   (cons-stream s1car
    ;                                (merge (stream-cdr s1)
    ;                                       (stream-cdr s2)))))))))
    ;
    ; (define S (cons-stream 1 (merge ?? ??)))
    
    (define (run-exercise)
      (error "Exercise 3.56: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-56.test.scm

Solution
:
    **TP proposed solution**
    
    Define S as 1 followed by the merge of scale-stream(S,2), scale-stream(S,3) and scale-stream(S,5). Merge keeps ascending order and suppresses equal heads by advancing both inputs. Every generated value has only these prime factors; every such positive integer can be reached from a smaller one by one of these multiplications.
    
    ```scheme
    ::include{exercise-3-56.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 2 3 4 5 6 8 9 10 12 15 16 18 20 24)
    ```

---
math: latexmath
---

Title
: Exercise

Prompt
:
    The `encode`procedure takes as arguments a message and a tree and produces the list of bits that gives the encoded message.:tp-ref:{href="!sicp-index-7f783ece1d948bde" silent id="index-occ-1235"}
    
    ```scheme
    (define (encode message tree)
      (if (null? message)
        '()
        (append (encode-symbol (car message) tree)
                (encode (cdr message) tree))))
    ```
    
    `Encode-symbol` is a procedure, which you must write, that returns the list of bits that encodes a given symbol according to a given tree. You should design `encode-symbol` so that it signals an error if the symbol is not in the tree at all. Test your procedure by encoding the result you obtained in exercise 2.67 with the sample tree and seeing whether it is the same as the original sample message.

Context
: [Original page](../13-2-3-symbolic-data.md)

Program
:
    ```scheme
    ; Exercise 2.68: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (encode message tree)
    ;   (if (null? message)
    ;     '()
    ;     (append (encode-symbol (car message) tree)
    ;             (encode (cdr message) tree))))
    
    (define (run-exercise)
      (error "Exercise 2.68: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-68.test.scm

Solution
:
    **TP proposed solution**
    
    At a leaf, return the empty bit list if its symbol matches, otherwise signal an unknown-symbol error. At an internal node, choose the child whose symbol set contains the requested symbol and cons 0 for left or 1 for right onto the recursive encoding. encode appends each symbol’s bit list. Define a policy for a one-symbol alphabet, since an empty code cannot preserve message length.
    
    ```scheme
    ::include{exercise-2-68.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (A D A B B C A)
    ```

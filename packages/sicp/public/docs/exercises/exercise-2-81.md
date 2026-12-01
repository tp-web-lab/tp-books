---
math: latexmath
---

Title
: Exercise

Prompt
:
    :tp-ref:{href="!sicp-index-cd5e9bb7e666d255" silent id="index-occ-1414"} Louis Reasoner has noticed that `apply-generic` may try to coerce the arguments to each other's type even if they already have the same type. Therefore, he reasons, we need to put procedures in the coercion table to "coerce" arguments of each type to their own type. For example, in addition to the `scheme-number->complex` coercion shown above, he would do::tp-ref:{href="!sicp-index-8b440b53b88ae6c4" silent id="index-occ-1415"}:tp-ref:{href="!sicp-index-886220a792ef506b" silent id="index-occ-1416"}
    
    ```scheme
    (define (scheme-number->scheme-number n) n)
    (define (complex->complex z) z)
    (put-coercion 'scheme-number 'scheme-number
      scheme-number->scheme-number)
    (put-coercion 'complex 'complex complex->complex)
    ```
    
    a. With Louis's coercion procedures installed, what happens if `apply-generic` is called with two arguments of type `scheme-number` or two arguments of type `complex` for an operation that is not found in the table for those types? For example, assume that we've defined a generic exponentiation operation:
    
    ```scheme
    (define (exp x y) (apply-generic 'exp x y))
    ```
    
    and have put a procedure for exponentiation in the Scheme-number package but not in any other package:
    
    ```scheme
    ;; following added to Scheme-number package
    (put 'exp '(scheme-number scheme-number)
      (lambda (x y) (tag (expt x y)))) ; using primitive expt
    ```
    
    What happens if we call `exp` with two complex numbers as arguments?
    b. Is Louis correct that something had to be done about coercion with arguments of the same type, or does `apply-generic` work correctly as is?
    c. Modify `apply-generic` so that it doesn't try coercion if the two arguments have the same type.

Context
: [Original page](../15-2-5-systems-with-generic-operations.md)

Program
:
    ```scheme
    ; Exercise 2.81: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (scheme-number->scheme-number n) n)
    ; (define (complex->complex z) z)
    ; (put-coercion 'scheme-number 'scheme-number
    ;   scheme-number->scheme-number)
    ; (put-coercion 'complex 'complex complex->complex)
    ;
    ; (define (exp x y) (apply-generic 'exp x y))
    ;
    ; ;; following added to Scheme-number package
    ; (put 'exp '(scheme-number scheme-number)
    ;   (lambda (x y) (tag (expt x y)))) ; using primitive expt
    
    (define (run-exercise)
      (error "Exercise 2.81: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-81.test.scm

Solution
:
    **TP proposed solution**
    
    Identity coercions can cause infinite recursion when equal-tag operands have no method. After direct dispatch fails, reject equal tags instead of coercing one to itself. For unequal tags try a genuine conversion and redispatch. This fixes the loop; it does not invent a missing same-type operation.
    
    ```scheme
    ::include{exercise-2-81.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    no-method
    ```

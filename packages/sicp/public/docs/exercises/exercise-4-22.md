---
math: latexmath
---

Title
: Exercise

Prompt
:
    Amazingly, Louis's intuition in exercise 4.21 is correct. It is indeed:tp-ref:{href="!sicp-index-23f73bcc7d2ffb50" silent id="index-occ-2465"} possible to specify recursive procedures without using `letrec` (or even `define`), although the method for accomplishing this is much more subtle than Louis imagined. The following expression computes 10:tp-ref:{href="!sicp-index-617281abbedf35a6" silent id="index-occ-2466"} factorial by applying a recursive factorial procedure::tp-ref:{href="^4-27"}
    
    ```scheme
    ((lambda (n)
        ((lambda (fact)
            (fact fact n))
         (lambda (ft k)
            (if (= k 1)
                1
                (* k (ft ft (- k 1)))))))
     10)
    ```
    
    a. Check (by evaluating the expression) that this really does compute factorials. Devise an analogous expression for computing Fibonacci numbers.
    b. Consider the following procedure, which includes mutually recursive internal definitions:
    
    ```scheme
    (define (f x)
       (define (even? n)
          (if (= n 0)
              true
          (odd? (- n 1))))
       (define (odd? n)
          (if (= n 0)
              false
              (even? (- n 1))))
       (even? x))
    ```
    
    Fill in the missing expressions to complete an alternative definition of `f`, which uses neither internal definitions nor `letrec`:
    
    ```scheme
    (define (f x)
       ((lambda (even? odd?)
      (even? even? odd? x))
        (lambda (ev? od? n)
      (if (= n 0) true (od? ?? ?? ??)))
        (lambda (ev? od? n)
      (if (= n 0) false (ev? ?? ?? ??)))))
    ```

Context
: [Original page](../23-4-1-the-metacircular-evaluator.md)

Source
: [Editable project](exercise-4-22.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-22.test.scm

Solution
:
    **TP proposed solution**
    
    Pass a procedure to itself as an explicit recursion argument: `(lambda (self n) (if (= n 0) 1 (* n (self self (- n 1)))))`, called with itself and n. For mutual even?/odd? recursion, pass both procedures to each and thread both through their recursive calls. No host-level definition is required beyond the outer binding of those procedure values.
    
    ```scheme
    ::include{exercise-4-22.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (720 #t #f)
    ```

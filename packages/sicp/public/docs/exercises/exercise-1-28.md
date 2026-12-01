---
math: latexmath
---

Title
: Exercise

Prompt
:
    One variant of the Fermat test that cannot be fooled is called the:tp-ref:{href="!sicp-index-cfd48f05489efd78" silent id="index-occ-0509"}:tp-ref:{href="!sicp-index-c71ad20502f39252" silent id="index-occ-0510"}:tp-ref:{href="!sicp-index-597a55f502992424" silent id="index-occ-0511"}:tp-ref:{href="!sicp-index-f70b7d84eac0302d" silent id="index-occ-0512"}:tp-ref:{href="!sicp-index-ee240a22a71b50e2" silent id="index-occ-0513"} *Miller–Rabin test* (:tp-ref:{href="@MIL76" label="Miller 1976"}; :tp-ref:{href="@RAB80" label="Rabin 1980"}). This starts from an alternate form of:tp-ref:{href="!sicp-index-aeded2159bf13f9b" silent id="index-occ-0514"} Fermat's Little Theorem, which states that if :latexmath:`n` is a prime number and :latexmath:`a` is any positive integer less than :latexmath:`n`, then :latexmath:`a` raised to the :latexmath:`(n-1)`st power is congruent to 1 modulo :latexmath:`n`. To test the primality of a number :latexmath:`n` by the Miller–Rabin test, we pick a random number :latexmath:`a < n` and raise :latexmath:`a` to the :latexmath:`(n-1)`st power modulo :latexmath:`n` using the `expmod`procedure. However, whenever we perform the squaring step in `expmod`, we check to see if we have discovered a "nontrivial square root of 1 modulo :latexmath:`n`," that is, a number not equal to 1 or :latexmath:`n-1` whose square is equal to 1 modulo :latexmath:`n`. It is possible to prove that if such a nontrivial square root of 1 exists, then :latexmath:`n` is not prime. It is also possible to prove that if :latexmath:`n` is an odd number that is not prime, then, for at least half the numbers :latexmath:`a < n`, computing :latexmath:`a^{n-1}` in this way will reveal a nontrivial square root of 1 modulo :latexmath:`n`. (This is why the Miller–Rabin test cannot be fooled.) Modify the `expmod`procedure to signal if it discovers a nontrivial square root of 1, and use this to implement the Miller–Rabin test with a procedure analogous to `fermat-test`. Check your procedure by testing various known primes and non-primes. Hint: One convenient way to make `expmod` signal is to have it return 0.

Context
: [Original page](../08-1-2-procedures-and-the-processes-they-generate.md)

Program
:
    ```scheme
    ; Exercise 1.28: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.28: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-28.test.scm

Solution
:
    **TP proposed solution**
    
    In the even-exponent branch, first compute the half-power x. If x is neither 1 nor n-1 but x² modulo n is 1, return the failure signal 0; otherwise return x² modulo n. A trial succeeds when the modified `expmod` of a to n-1 equals 1. Treat 2 as prime, n<2 and even n>2 as composite, then try bases in [2,n-2]. The Carmichael examples fail for suitable bases; repeated random trials reduce, but do not eliminate, the probability of accepting other composites.
    
    ```scheme
    ::include{exercise-1-28.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (#t #f #f #f)
    ```

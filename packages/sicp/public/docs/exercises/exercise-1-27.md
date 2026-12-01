---
math: latexmath
---

Title
: Exercise

Prompt
:
    Demonstrate that the:tp-ref:{href="!sicp-index-5234b639cd35f99b" silent id="index-occ-0508"} Carmichael numbers listed in footnote 48 really do fool the Fermat test. That is, write a procedure that takes an integer :latexmath:`n` and tests whether :latexmath:`a^n` is congruent to :latexmath:`a` modulo :latexmath:`n` for every :latexmath:`a < n`, and try your procedure on the given Carmichael numbers.

Context
: [Original page](../08-1-2-procedures-and-the-processes-they-generate.md)

Program
:
    ```scheme
    ; Exercise 1.27: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.27: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-27.test.scm

Solution
:
    **TP proposed solution**
    
    For each integer a from 1 through n-1, compare `(expmod a n n)` with a; stop on the first failure. All bases pass for 561, 1105, 1729, 2465, 2821 and 6601 even though these numbers are composite. Trial division, or the modified primality test, distinguishes them from primes.
    
    ```scheme
    ::include{exercise-1-27.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (#t #t)
    ```

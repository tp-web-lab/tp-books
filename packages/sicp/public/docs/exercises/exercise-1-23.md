---
math: latexmath
---

Title
: Exercise

Prompt
:
    The:tp-ref:{href="!sicp-index-3f9fb307e6b25ac2" silent id="index-occ-0505"} `smallest-divisor`procedure shown at the start of this section does lots of needless testing: After it checks to see if the number is divisible by 2 there is no point in checking to see if it is divisible by any larger even numbers. This suggests that the values used for `test-divisor` should not be 2, 3, 4, 5, 6, … but rather 2, 3, 5, 7, 9, …. To implement this change, define a procedure`next` that returns 3 if its input is equal to 2 and otherwise returns its input plus 2. Modify the `smallest-divisor`procedure to use `(next test-divisor)` instead of `(+ test-divisor 1)`. With `timed-prime-test` incorporating this modified version of `smallest-divisor`, run the test for each of the 12 primes found in exercise 1.22. Since this modification halves the number of test steps, you should expect it to run about twice as fast. Is this expectation confirmed? If not, what is the observed ratio of the speeds of the two algorithms, and how do you explain the fact that it is different from 2?

Context
: [Original page](../08-1-2-procedures-and-the-processes-they-generate.md)

Program
:
    ```scheme
    ; Exercise 1.23: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.23: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-23.test.scm

Solution
:
    **TP proposed solution**
    
    Define `(next d)` as `(if (= d 2) 3 (+ d 2))` and call it in `find-divisor`. Divisor 2 is still checked; subsequent even divisors are skipped. Repeat the same prime batches from 1.22. About half as many divisibility tests are required, but the extra branch and timing overhead mean that elapsed times need not be exactly halved.
    
    ```scheme
    ::include{exercise-1-23.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1009 1013 1019)
    ```

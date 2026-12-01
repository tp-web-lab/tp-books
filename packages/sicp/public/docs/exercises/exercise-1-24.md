---
math: latexmath
---

Title
: Exercise

Prompt
:
    Modify the `timed-prime-test`procedure of exercise 1.22 to use `fast-prime?` (the Fermat method), and test each of the 12 primes you found in that exercise. Since the Fermat test has :latexmath:`\Theta(\log n)` growth, how would you expect the time to test primes near 1,000,000 to compare with the time needed to test primes near 1000? Do your data bear this out? Can you explain any discrepancy you find?

Context
: [Original page](../08-1-2-procedures-and-the-processes-they-generate.md)

Program
:
    ```scheme
    ; Exercise 1.24: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.24: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-24.test.scm

Solution
:
    **TP proposed solution**
    
    Replace the deterministic predicate in the timed test with a fixed number of Fermat trials. Each modular exponentiation performs logarithmically many squarings; increasing the magnitude from 10³ to 10⁶ roughly doubles the exponent bit length, rather than multiplying trial-division work by √1000. Keep the number of trials fixed and repeat measurements; big-integer costs and random-number overhead affect actual browser timings.
    
    ```scheme
    ::include{exercise-1-24.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (#t #t)
    ```

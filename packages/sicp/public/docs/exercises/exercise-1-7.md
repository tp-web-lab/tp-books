---
math: latexmath
---

Title
: Exercise

Prompt
:
    The `good-enough?` test used in computing square roots will not be very effective for finding the square roots of very small numbers. Also, in real computers, arithmetic operations are almost always performed with limited precision. This makes our test inadequate for very large numbers. Explain these statements, with examples showing how the test fails for small and large numbers. An alternative strategy for implementing `good-enough?` is to watch how `guess` changes from one iteration to the next and to stop when the change is a very small fraction of the guess. Design a square-root procedure that uses this kind of end test. Does this work better for small and large numbers?

Context
: [Original page](../07-1-1-the-elements-of-programming.md)

Program
:
    ```scheme
    ; Exercise 1.7: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.7: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-7.test.scm

Solution
:
    **TP proposed solution**
    
    Compare successive guesses, not the absolute error in their squares. Stop when the next guess equals the current guess (rounding stagnation) or their relative difference is below a tolerance. Return zero directly for a zero radicand and reject negative inputs in a real-only implementation. A fixed absolute threshold accepts poor guesses for tiny radicands; for large ones the spacing of floating-point numbers can prevent that threshold ever being met.
    
    ```scheme
    ::include{exercise-1-7.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (#t #t)
    ```

---
math: latexmath
---

Title
: Exercise

Prompt
:
    A semaphore:tp-ref:{href="!sicp-index-a076bff3f02a250b" silent id="index-occ-2001"} (of size :latexmath:`n`) is a generalization of a mutex. Like a mutex, a semaphore supports acquire and release operations, but it is more general in that up to :latexmath:`n`processes can acquire it concurrently. Additional processes that attempt to acquire the semaphore must wait for release operations. Give implementations of semaphores
    a. in terms of mutexes
    b. in terms of atomic `test-and-set!` operations.

Context
: [Original page](../20-3-4-concurrency-time-is-of-the-essence.md)

Program
:
    ```scheme
    ; Exercise 3.47: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.47: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-47.test.scm

Solution
:
    **TP proposed solution**
    
    Protect a count initially n with a mutex. Acquire enters the critical section and decrements only if count>0; otherwise it releases the lock and retries or waits. Release increments, rejecting over-release if ownership/count bounds are tracked. A test-and-set version uses an atomic flag to protect the same counter. The browser’s single-threaded Scheme session cannot establish correctness of actual parallel execution; reason about atomic transitions and test with a simulated scheduler.
    
    ```scheme
    ::include{exercise-3-47.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (#t #t #f #t)
    ```

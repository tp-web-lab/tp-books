---
math: latexmath
---

Title
: Exercise

Prompt
:
    Unfortunately, Alyssa's:tp-ref:{href="!sicp-index-1693581dc203a9a1" silent id="index-occ-2185"}:tp-ref:{href="!sicp-index-78ae995e48004d2f" silent id="index-occ-2186"}:tp-ref:{href="!sicp-index-f5e76647c671a8d9" silent id="index-occ-2187"}:tp-ref:{href="!sicp-index-20da78df3a9ffef8" silent id="index-occ-2188"} zero-crossing detector in exercise 3.74 proves to be insufficient, because the noisy signal from the sensor leads to spurious zero crossings. Lem E. Tweakit, a hardware specialist, suggests that Alyssa smooth the signal to filter out the noise before extracting the zero crossings. Alyssa takes his advice and decides to extract the zero crossings from the signal constructed by averaging each value of the sense data with the previous value. She explains the problem to her assistant, Louis Reasoner, who attempts to implement the idea, altering Alyssa's program as follows:
    
    ```scheme
    (define (make-zero-crossings input-stream last-value)
      (let ((avpt (/ (+ (stream-car input-stream) last-value) 2)))
        (cons-stream (sign-change-detector avpt last-value)
                     (make-zero-crossings (stream-cdr input-stream)
                                          avpt))))
    ```
    
    This does not correctly implement Alyssa's plan. Find the bug that Louis has installed and fix it without changing the structure of the program. (Hint: You will need to increase the number of arguments to `make-zero-crossings`.)

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.75: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (make-zero-crossings input-stream last-value)
    ;   (let ((avpt (/ (+ (stream-car input-stream) last-value) 2)))
    ;     (cons-stream (sign-change-detector avpt last-value)
    ;                  (make-zero-crossings (stream-cdr input-stream)
    ;                                       avpt))))
    
    (define (run-exercise)
      (error "Exercise 3.75: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-75.test.scm

Solution
:
    **TP proposed solution**
    
    Keep two states: the preceding raw sample and the preceding averaged sample. For each new raw value, average it with the previous raw value, compare that average with the previous average, and recur with the current raw value and current average. Reusing the averaged value as the next raw predecessor changes the intended filter.
    
    ```scheme
    ::include{exercise-3-75.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (0 0 0 -1 1)
    ```

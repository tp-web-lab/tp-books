---
math: latexmath
---

Title
: Exercise

Prompt
:
    Alyssa P. Hacker is designing a system to process signals coming from physical sensors. One important feature she wishes to produce is a signal that describes the:tp-ref:{href="!sicp-index-1693581dc203a9a1" silent id="index-occ-2183"}:tp-ref:{href="!sicp-index-78ae995e48004d2f" silent id="index-occ-2184"} *zero crossings* of the input signal. That is, the resulting signal should be :latexmath:`+1` whenever the input signal changes from negative to positive, :latexmath:`-1` whenever the input signal changes from positive to negative, and 0 otherwise. (Assume that the sign of a 0 input is positive.) For example, a typical input signal with its associated zero-crossing signal would be
    
    :latexmath:`\ldots` 1 2 1.5 1 0.5 -0.1 -2 -3 -2 -0.5 0.2 3 4 :latexmath:`\ldots` :latexmath:`\ldots` 0 0 0 0 0 -1 0 0 0 0 1 0 0 :latexmath:`\ldots`
    
    In Alyssa's system, the signal from the sensor is represented as a stream `sense-data` and the stream `zero-crossings` is the corresponding stream of zero crossings. Alyssa first writes a procedure`sign-change-detector` that takes two values as arguments and compares the signs of the values to produce an appropriate :latexmath:`0`, :latexmath:`1`, or :latexmath:`-1`. She then constructs her zero-crossing stream as follows:
    
    ```scheme
    (define (make-zero-crossings input-stream last-value)
      (cons-stream
       (sign-change-detector (stream-car input-stream) last-value)
       (make-zero-crossings (stream-cdr input-stream)
                            (stream-car input-stream))))
    
    (define zero-crossings (make-zero-crossings sense-data 0))
    ```
    
    Alyssa's boss, Eva Lu Ator, walks by and suggests that this program is approximately equivalent to the following one, which uses the generalized version of `stream-map` from exercise 3.50:
    
    ```scheme
    (define zero-crossings
      (stream-map sign-change-detector sense-data expression))
    ```
    
    Complete the program by supplying the indicated *expression*.

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.74: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (make-zero-crossings input-stream last-value)
    ;   (cons-stream
    ;    (sign-change-detector (stream-car input-stream) last-value)
    ;    (make-zero-crossings (stream-cdr input-stream)
    ;                         (stream-car input-stream))))
    ; 
    ; (define zero-crossings (make-zero-crossings sense-data 0))
    ;
    ; (define zero-crossings
    ;   (stream-map sign-change-detector sense-data expression))
    
    (define (run-exercise)
      (error "Exercise 3.74: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-74.test.scm

Solution
:
    **TP proposed solution**
    
    Map sign-change-detector over the input stream and a copy of that stream prefixed with the initial previous value (commonly zero). The detector returns 1 for a transition from negative to nonnegative, -1 for the reverse, and 0 otherwise; choose the exact zero convention consistently.
    
    ```scheme
    ::include{exercise-3-74.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (0 0 -1 0 1)
    ```

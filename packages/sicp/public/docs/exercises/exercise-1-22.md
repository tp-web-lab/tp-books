---
math: latexmath
---

Title
: Exercise

Prompt
:
    Most Lisp implementations include a primitive called:tp-ref:{href="!sicp-index-02116ce15930040a" silent id="index-occ-0500"}:tp-ref:{href="!sicp-index-b1d1239486fc1021" silent id="index-occ-0501"} `runtime` that returns an integer that specifies the amount of time the system has been running (measured, for example, in microseconds). The following `timed-prime-test` procedure, when called with an integer :latexmath:`n`, prints :latexmath:`n` and checks to see if :latexmath:`n` is prime. If :latexmath:`n` is prime, the procedure prints three asterisks followed by the amount of time used in performing the test.:tp-ref:{href="!sicp-index-5451f4e91cb23a2f" silent id="index-occ-0502"}:tp-ref:{href="!sicp-index-9d0e7ed4bd5ac8b7" silent id="index-occ-0503"}:tp-ref:{href="!sicp-index-38e39122555f99f2" silent id="index-occ-0504"}
    
    ```scheme
    (define (timed-prime-test n)
      (newline)
      (display n)
      (start-prime-test n (runtime)))
    
    (define (start-prime-test n start-time)
      (if (prime? n)
          (report-prime (- (runtime) start-time))))
    
    (define (report-prime elapsed-time)
      (display " *** ")
      (display elapsed-time))
    ```
    
    Using this procedure, write a procedure`search-for-primes` that checks the primality of consecutive odd integers in a specified range. Use your procedure to find the three smallest primes larger than 1000; larger than 10,000; larger than 100,000; larger than 1,000,000. Note the time needed to test each prime. Since the testing algorithm has order of growth of :latexmath:`\Theta(\sqrt{n})`, you should expect that testing for primes around 10,000 should take about :latexmath:`\sqrt{10}` times as long as testing for primes around 1000. Do your timing data bear this out? How well do the data for 100,000 and 1,000,000 support the :latexmath:`\sqrt{n}` prediction? Is your result compatible with the notion that programs on your machine run in time proportional to the number of steps required for the computation?

Context
: [Original page](../08-1-2-procedures-and-the-processes-they-generate.md)

Program
:
    ```scheme
    ; Exercise 1.22: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (timed-prime-test n)
    ;   (newline)
    ;   (display n)
    ;   (start-prime-test n (runtime)))
    ; 
    ; (define (start-prime-test n start-time)
    ;   (if (prime? n)
    ;       (report-prime (- (runtime) start-time))))
    ; 
    ; (define (report-prime elapsed-time)
    ;   (display " *** ")
    ;   (display elapsed-time))
    
    (define (run-exercise)
      (error "Exercise 1.22: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-22.test.scm

Solution
:
    **TP proposed solution**
    
    Search odd candidates in increasing order, testing primality and printing elapsed time only for primes, until three primes have been found. The first triples above 10³,10⁴,10⁵,10⁶ are (1009 1013 1019), (10007 10009 10037), (100003 100019 100043), and (1000003 1000033 1000037). Trial division predicts a factor of √10 between successive ranges. In a browser, repeat batches: millisecond clock resolution, JIT compilation and scheduling make individual measurements unreliable.
    
    ```scheme
    ::include{exercise-1-22.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1009 1013 1019)
    ```

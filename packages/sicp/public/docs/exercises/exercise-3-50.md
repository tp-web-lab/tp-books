---
math: latexmath
---

Title
: Exercise

Prompt
:
    Complete the following definition, which generalizes `stream-map` to allow procedures that take multiple arguments, analogous to `map` in section 2.2.3, footnote 12.:tp-ref:{href="!sicp-index-40076797a7879bd4" silent id="index-occ-2073"}
    
    ```scheme
    (define (stream-map proc . argstreams)
      (if (?? (car argstreams))
          the-empty-stream
          (??
           (apply proc (map ?? argstreams))
           (apply stream-map
                  (cons proc (map ?? argstreams))))))
    ```

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.50: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (stream-map proc . argstreams)
    ;   (if (?? (car argstreams))
    ;       the-empty-stream
    ;       (??
    ;        (apply proc (map ?? argstreams))
    ;        (apply stream-map
    ;               (cons proc (map ?? argstreams))))))
    
    (define (run-exercise)
      (error "Exercise 3.50: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-50.test.scm

Solution
:
    **TP proposed solution**
    
    Stop if an input stream is empty. The head is `(apply proc (map stream-car argstreams))`; the delayed tail recursively invokes stream-map on proc and `(map stream-cdr argstreams)` using apply. This supports a variable number of streams. If the exercise assumes equal lengths, stopping on the first stream suffices under that precondition.
    
    ```scheme
    ::include{exercise-3-50.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (3 6 9 12 15)
    ```

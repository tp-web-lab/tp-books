---
math: latexmath
---

Title
: Exercise

Prompt
:
    Eva Lu Ator has a criticism of Louis's approach in exercise 3.75.:tp-ref:{href="!sicp-index-1693581dc203a9a1" silent id="index-occ-2190"}:tp-ref:{href="!sicp-index-78ae995e48004d2f" silent id="index-occ-2191"}:tp-ref:{href="!sicp-index-f5e76647c671a8d9" silent id="index-occ-2192"}:tp-ref:{href="!sicp-index-20da78df3a9ffef8" silent id="index-occ-2193"} The program he wrote is not modular, because it intermixes the operation of smoothing with the zero-crossing extraction. For example, the extractor should not have to be changed if Alyssa finds a better way to condition her input signal. Help Louis by writing a procedure`smooth` that takes a stream as input and produces a stream in which each element is the average of two successive input stream elements. Then use `smooth` as a component to implement the zero-crossing detector in a more modular style.

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.76: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.76: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-76.test.scm

Solution
:
    **TP proposed solution**
    
    Separate smooth from the zero-crossing detector. smooth maps pairwise averaging over adjacent samples; zero-crossings compares adjacent values of the resulting stream. To change the smoothing filter, replace only smooth. Preserve the initial-sample convention so both formulations can be compared.
    
    ```scheme
    ::include{exercise-3-76.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (0 0 0 -1 1)
    ```

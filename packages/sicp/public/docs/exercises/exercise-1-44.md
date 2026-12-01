---
math: latexmath
---

Title
: Exercise

Prompt
:
    The idea of:tp-ref:{href="!sicp-index-1bd3009f884d404a" silent id="index-occ-0665"}:tp-ref:{href="!sicp-index-014d5d9123e58b6a" silent id="index-occ-0666"} *smoothing* a function is an important concept in:tp-ref:{href="!sicp-index-d92e21cbaa1379fb" silent id="index-occ-0667"} signal processing. If :latexmath:`f` is a function and :latexmath:`dx` is some small number, then the smoothed version of :latexmath:`f` is the function whose value at a point :latexmath:`x` is the average of :latexmath:`f(x-dx)`, :latexmath:`f(x)`, and :latexmath:`f(x+dx)`. Write a procedure`smooth` that takes as input a procedure that computes :latexmath:`f` and returns a procedure that computes the smoothed :latexmath:`f`. It is sometimes valuable to repeatedly smooth a function (that is, smooth the smoothed function, and so on) to obtained the *:latexmath:`n`-fold smoothed function*. Show how to generate the :latexmath:`n`-fold smoothed function of any given function using `smooth` and `repeated` from exercise 1.43.

Context
: [Original page](../09-1-3-formulating-abstractions-with-higher-order-procedures.md)

Program
:
    ```scheme
    ; Exercise 1.44: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.44: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-44.test.scm

Solution
:
    **TP proposed solution**
    
    Define smooth(f) to return the average of f(x-dx), f(x), f(x+dx). To smooth n times, apply the higher-order operation smooth repeatedly to f: `((repeated smooth n) f)`. Repeating f itself is not repeated smoothing.
    
    ```scheme
    ::include{exercise-1-44.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```

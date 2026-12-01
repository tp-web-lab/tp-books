---
math: latexmath
---

Title
: Exercise

Prompt
:
    Use the results of exercises 3.60 and 3.61 to define a procedure:tp-ref:{href="!sicp-index-51c33f25fc5610be" silent id="index-occ-2128"}:tp-ref:{href="!sicp-index-e473415300392348" silent id="index-occ-2129"}:tp-ref:{href="!sicp-index-f13ed0b3151f7be9" silent id="index-occ-2130"}`div-series` that divides two power series. `Div-series` should work for any two series, provided that the denominator series begins with a nonzero constant term. (If the denominator has a zero constant term, then `div-series` should signal an error.) Show how to use `div-series` together with the result of exercise 3.59 to generate the power series for:tp-ref:{href="!sicp-index-10b81ecaa9e058af" silent id="index-occ-2131"} tangent.

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.62: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.62: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-62.test.scm

Solution
:
    **TP proposed solution**
    
    If the denominator constant is c≠0, scale the denominator by 1/c to make its constant 1, invert it with invert-unit-series, multiply by the numerator, then scale by 1/c. Reject c=0. Dividing sine-series by cosine-series produces tangent-series.
    
    ```scheme
    ::include{exercise-3-62.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (0 1 0 1/3 0 2/15)
    ```

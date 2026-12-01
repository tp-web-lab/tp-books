---
math: latexmath
---

Title
: Exercise

Prompt
:
    Design a procedure that evolves an iterative exponentiation process that uses successive squaring and uses a logarithmic number of steps, as does `fast-expt`. (Hint: Using the observation that :latexmath:`(b^{n/2})^2 =(b^2)^{n/2}`, keep, along with the exponent :latexmath:`n` and the base :latexmath:`b`, an additional state variable :latexmath:`a`, and define the state transformation in such a way that the product :latexmath:`a b^n` is unchanged from state to state. At the beginning of the process :latexmath:`a` is taken to be 1, and the answer is given by the value of :latexmath:`a` at the end of the process. In general, the technique of defining an:tp-ref:{href="!sicp-index-a0df601aff44771c" silent id="index-occ-0435"} *invariant quantity* that remains unchanged from state to state is a powerful way to think about the design of:tp-ref:{href="!sicp-index-c002835bf6c7503b" silent id="index-occ-0436"} iterative algorithms.)

Context
: [Original page](../08-1-2-procedures-and-the-processes-they-generate.md)

Program
:
    ```scheme
    ; Exercise 1.16: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.16: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-16.test.scm

Solution
:
    **TP proposed solution**
    
    Maintain the invariant `a * b^n = original-base^original-exponent`. Start with a=1. If n is even, replace b with b² and n with n/2; if odd, replace a with a*b and n with n-1. Return a when n=0. The loop is tail-recursive and performs logarithmically many steps for a nonnegative integer exponent.
    
    ```scheme
    ::include{exercise-1-16.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1024 1)
    ```

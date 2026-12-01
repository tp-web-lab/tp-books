---
math: latexmath
---

Title
: Exercise

Prompt
:
    We saw in section 1.3.3 that attempting to compute square roots by naively finding a fixed point of :latexmath:`y\mapsto x/y` does not converge, and that this can be fixed by average damping. The same method works for finding cube roots as fixed points of the average-damped :latexmath:`y\mapsto x/y^2`. Unfortunately, the process does not work for:tp-ref:{href="!sicp-index-3af5fe1c761a5d9d" silent id="index-occ-0668"}:tp-ref:{href="!sicp-index-266c4d515b03b35f" silent id="index-occ-0669"} fourth roots—a single average damp is not enough to make a fixed-point search for :latexmath:`y\mapsto x/y^3` converge. On the other hand, if we average-damp twice (i.e., use the average damp of the average damp of :latexmath:`y\mapsto x/y^3`) the fixed-point search does converge. Do some experiments to determine how many average damps are required to compute:tp-ref:{href="!sicp-index-cb35a2db2417bc2f" silent id="index-occ-0670"}:tp-ref:{href="!sicp-index-fc7fe1b86ea02125" silent id="index-occ-0671"} :latexmath:`n`th roots as a fixed-point search based upon repeated average damping of :latexmath:`y\mapsto x/y^{n-1}`. Use this to implement a simple procedure for computing :latexmath:`n`th roots using `fixed-point`,`average-damp`, and the `repeated`procedure of exercise 1.43. Assume that any arithmetic operations you need are available as primitives.

Context
: [Original page](../09-1-3-formulating-abstractions-with-higher-order-procedures.md)

Program
:
    ```scheme
    ; Exercise 1.45: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.45: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-45.test.scm

Solution
:
    **TP proposed solution**
    
    Apply the fixed-point search to x/y^(n-1), damped floor(log2(n)) times for n≥2. The derivative at a positive root after k dampings is 1-n/2^k, whose absolute value must be below 1 for local convergence. Handle n=1 and x=0 separately; negative radicands have real roots only for odd n. Use a nonzero initial guess and a bounded iteration count.
    
    ```scheme
    ::include{exercise-1-45.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (#t #t)
    ```

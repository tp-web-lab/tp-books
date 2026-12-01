---
math: latexmath
---

Title
: Exercise

Prompt
:
    *Monte Carlo integration*:tp-ref:{href="!sicp-index-9f63866501a0bfa7" silent id="index-occ-1587"}:tp-ref:{href="!sicp-index-b7b22b26abe8970c" silent id="index-occ-1588"}:tp-ref:{href="!sicp-index-f68601798aba066a" silent id="index-occ-1589"} is a method of estimating definite integrals by means of Monte Carlo simulation. Consider computing the area of a region of space described by a predicate :latexmath:`P(x, y)` that is true for points :latexmath:`(x, y)` in the region and false for points not in the region. For example, the region contained within a circle of radius :latexmath:`3` centered at :latexmath:`(5, 7)` is described by the predicate that tests whether :latexmath:`(x-5)^2 + (y-7)^2\leq 3^2`. To estimate the area of the region described by such a predicate, begin by choosing a rectangle that contains the region. For example, a rectangle with diagonally opposite corners at :latexmath:`(2, 4)` and :latexmath:`(8, 10)` contains the circle above. The desired integral is the area of that portion of the rectangle that lies in the region. We can estimate the integral by picking, at random, points :latexmath:`(x, y)` that lie in the rectangle, and testing :latexmath:`P(x, y)` for each point to determine whether the point lies in the region. If we try this with many points, then the fraction of points that fall in the region should give an estimate of the proportion of the rectangle that lies in the region. Hence, multiplying this fraction by the area of the entire rectangle should produce an estimate of the integral.
    
    Implement Monte Carlo integration as a procedure:tp-ref:{href="!sicp-index-7909c7519c9fbfb5" silent id="index-occ-1590"}`estimate-integral` that takes as arguments a predicate `P`, upper and lower bounds `x1`, `x2`, `y1`, and `y2` for the rectangle, and the number of trials to perform in order to produce the estimate. Your procedure should use the same `monte-carlo`procedure that was used above to estimate :latexmath:`\pi`. Use your `estimate-integral` to produce an estimate of :latexmath:`\pi` by measuring the area of a unit circle.
    
    You will find it useful to have a procedure that returns a number chosen at random from a given range. The following `random-in-range`procedure implements this in terms of the `random` procedure used in section 1.2.6, which returns a nonnegative number less than its input.:tp-ref:{href="^3-8"}:tp-ref:{href="!sicp-index-92d5979ae4f2ac5c" silent id="index-occ-1594"}
    
    ```scheme
    (define (random-in-range low high)
      (let ((range (- high low)))
        (+ low (random range))))
    ```

Context
: [Original page](../17-3-1-assignment-and-local-state.md)

Program
:
    ```scheme
    ; Exercise 3.5: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (random-in-range low high)
    ;   (let ((range (- high low)))
    ;     (+ low (random range))))
    
    (define (run-exercise)
      (error "Exercise 3.5: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-5.test.scm

Solution
:
    **TP proposed solution**
    
    Draw x and y independently and uniformly from the rectangle. Monte Carlo estimates the fraction satisfying P; multiply by the rectangle’s area. For the circle centered at (5,7) with radius 3 inside [2,8]×[4,10], use (x-5)²+(y-7)²≤9; dividing the estimated area by 9 estimates π. Results are stochastic, so compare confidence/error behavior rather than exact strings.
    
    ```scheme
    ::include{exercise-3-5.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```

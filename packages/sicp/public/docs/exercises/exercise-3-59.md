---
math: latexmath
---

Title
: Exercise

Prompt
:
    In section 2.5.3 we saw how to implement a polynomial arithmetic system representing polynomials as lists of terms. In a similar way, we can work with:tp-ref:{href="!sicp-index-6824d0512f39fe2d" silent id="index-occ-2116"}:tp-ref:{href="!sicp-index-042417eacb0a3a42" silent id="index-occ-2117"}:tp-ref:{href="!sicp-index-9774f596732229a7" silent id="index-occ-2118"}:tp-ref:{href="!sicp-index-a7d9f8396097d820" silent id="index-occ-2119"}:tp-ref:{href="!sicp-index-5fe2b80af442170c" silent id="index-occ-2120"} *power series*, such as
    
    
    
    ```latexmath
    \begin{array}{rll}
    e^{x} &=&
    1+x+\dfrac{x^{2}}{2}+\dfrac{x^{3}}{3\cdot2}
    +\dfrac{x^{4}}{4\cdot 3\cdot 2}+\cdots, \\[9pt]
    \cos x &=& 1-\dfrac{x^{2}}{2}+\dfrac{x^{4}}{4\cdot 3\cdot 2}-\cdots, \\[9pt]
    \sin x &=& x-\dfrac{x^{3}}{3\cdot 2}
    +\dfrac{x^{5}}{5\cdot 4\cdot 3\cdot 2}- \cdots,
    \end{array}
    ```
    
    
    
    represented as infinite streams. We will represent the series :latexmath:`a_0 + a_1 x + a_2 x^2 + a_3 x^3 + \cdots` as the stream whose elements are the coefficients :latexmath:`a_0, a_1, a_2, a_3,`….
    a. The:tp-ref:{href="!sicp-index-70134958a4e1bd60" silent id="index-occ-2121"}:tp-ref:{href="!sicp-index-65df225b6e46d858" silent id="index-occ-2122"} integral of the series :latexmath:`a_0 + a_1 x + a_2 x^2 + a_3 x^3 + \cdots` is the series
    
    
    
    ```latexmath
    \begin{array}{l}
    c + a_0 x + \frac{1}{2}a_1 x^2 + \frac{1}{3}a_2 x^3 + \frac{1}{4}a_3
    x^4 + \cdots
    \end{array}
    ```
    
    
    
    where :latexmath:`c` is any constant. Define a procedure:tp-ref:{href="!sicp-index-dbb45e0a38402c8f" silent id="index-occ-2123"}`integrate-series` that takes as input a stream :latexmath:`a_0, a_1, a_2,\ldots` representing a power series and returns the stream :latexmath:`a_0, \frac{1}{2}a_1, \frac{1}{3}a_2,\ldots` of coefficients of the nonconstant terms of the integral of the series. (Since the result has no constant term, it doesn't represent a power series; when we use `integrate-series`, we will `cons` on the appropriate constant.)
    b. The function :latexmath:`x\mapsto e^x` is its own derivative. This implies that :latexmath:`e^x` and the integral of :latexmath:`e^x` are the same series, except for the constant term, which is :latexmath:`e^0 = 1`. Accordingly, we can generate the series for :latexmath:`e^x` as
    
    ```scheme
    (define exp-series
      (cons-stream 1 (integrate-series exp-series)))
    ```
    
    Show how to generate the series for sine and cosine, starting from the facts that the derivative of sine is cosine and the derivative of cosine is the negative of sine:
    
    ```scheme
    (define cosine-series
      (cons-stream 1 ??))
    
    (define sine-series
      (cons-stream 0 ??))
    ```

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.59: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define exp-series
    ;   (cons-stream 1 (integrate-series exp-series)))
    ;
    ; (define cosine-series
    ;   (cons-stream 1 ??))
    ; 
    ; (define sine-series
    ;   (cons-stream 0 ??))
    
    (define (run-exercise)
      (error "Exercise 3.59: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-59.test.scm

Solution
:
    **TP proposed solution**
    
    integrate-series maps division over coefficients and the positive integers, so a0,a1,a2,… become a0,a1/2,a2/3,… . exp-series is 1 followed by its own integrated coefficients. Sine starts at 0 with the integral of cosine as its tail; cosine starts at 1 with the negative integral of sine. Delayed tails permit these mutual definitions.
    
    ```scheme
    ::include{exercise-3-59.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((0 1 0 -1/6 0) (1 0 -1/2 0 1/24))
    ```

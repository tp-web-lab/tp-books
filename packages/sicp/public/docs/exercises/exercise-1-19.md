---
math: latexmath
---

Title
: Exercise

Prompt
:
    There is a clever algorithm for computing the Fibonacci numbers in a:tp-ref:{href="!sicp-index-09ed71074e328373" silent id="index-occ-0441"} logarithmic number of steps. Recall the transformation of the state variables :latexmath:`a` and :latexmath:`b` in the `fib-iter` process of section 1.2.2: :latexmath:`a\leftarrow a+b` and :latexmath:`b\leftarrow a`. Call this transformation :latexmath:`T`, and observe that applying :latexmath:`T` over and over again :latexmath:`n` times, starting with 1 and 0, produces the pair :latexmath:`\textrm{Fib}(n+1)` and :latexmath:`\textrm{Fib}(n)`. In other words, the Fibonacci numbers are produced by applying :latexmath:`T^n`, the :latexmath:`n`th power of the transformation :latexmath:`T`, starting with the pair :latexmath:`(1,0)`. Now consider :latexmath:`T` to be the special case of :latexmath:`p=0` and :latexmath:`q=1` in a family of transformations :latexmath:`T_{pq}`, where :latexmath:`T_{pq}` transforms the pair :latexmath:`(a,b)` according to :latexmath:`a\leftarrow bq+aq+ap` and :latexmath:`b\leftarrow bp+aq`. Show that if we apply such a transformation :latexmath:`T_{pq}` twice, the effect is the same as using a single transformation :latexmath:`T_{p'q'}` of the same form, and compute :latexmath:`p'` and :latexmath:`q'` in terms of :latexmath:`p` and :latexmath:`q`. This gives us an explicit way to square these transformations, and thus we can compute :latexmath:`T^n` using successive squaring, as in the `fast-expt`procedure. Put this all together to complete the following procedure, which runs in a logarithmic number of steps::tp-ref:{href="^1-42"}
    
    ```scheme
    (define (fib n)
      (fib-iter 1 0 0 1 n))
    (define (fib-iter a b p q count)
      (cond ((= count 0) b)
            ((even? count)
             (fib-iter a
                       b
                       ??      ; compute p'
                       ??      ; compute q'
                       (/ count 2)))
            (else (fib-iter (+ (* b q) (* a q) (* a p))
                            (+ (* b p) (* a q))
                            p
                            q
                            (- count 1)))))
    ```

Context
: [Original page](../08-1-2-procedures-and-the-processes-they-generate.md)

Program
:
    ```scheme
    ; Exercise 1.19: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (fib n)
    ;   (fib-iter 1 0 0 1 n))
    ; (define (fib-iter a b p q count)
    ;   (cond ((= count 0) b)
    ;         ((even? count)
    ;          (fib-iter a
    ;                    b
    ;                    ??      ; compute p'
    ;                    ??      ; compute q'
    ;                    (/ count 2)))
    ;         (else (fib-iter (+ (* b q) (* a q) (* a p))
    ;                         (+ (* b p) (* a q))
    ;                         p
    ;                         q
    ;                         (- count 1)))))
    
    (define (run-exercise)
      (error "Exercise 1.19: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-19.test.scm

Solution
:
    **TP proposed solution**
    
    For a squared transformation use p′=p²+q² and q′=2pq+q². The even-count branch recurs with unchanged a,b, these new p,q, and count/2. The odd branch uses a′=bq+aq+ap and b′=bp+aq with count-1. Start with a=1,b=0,p=0,q=1 and return b at count=0.
    
    ```scheme
    ::include{exercise-1-19.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (0 55 6765)
    ```

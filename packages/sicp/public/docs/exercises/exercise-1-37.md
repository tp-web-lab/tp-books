---
math: latexmath
---

Title
: Exercise

Prompt
:
    An infinite:tp-ref:{href="!sicp-index-6931147d0e439725" silent id="index-occ-0611"} *continued fraction* is an expression of the form
    
    
    
    ```latexmath
    \begin{array}{lll}
    f & = & {\dfrac{N_1}{D_1+
    \dfrac{N_2}{D_2+
    \dfrac{N_3}{D_3+\cdots }}}}
    \end{array}
    ```
    
    
    
    As an example, one can show that the infinite continued fraction expansion with the :latexmath:`N_i` and the :latexmath:`D_i` all equal to 1 produces :latexmath:`1/\phi`, where :latexmath:`\phi` is the:tp-ref:{href="!sicp-index-2b8ec999312d28f6" silent id="index-occ-0612"}:tp-ref:{href="!sicp-index-42e8a3ab413c28c0" silent id="index-occ-0613"} golden ratio (described in section 1.2.2). One way to approximate an infinite continued fraction is to truncate the expansion after a given number of terms. Such a truncation—a so-called *:latexmath:`k`-term finite continued fraction*—has the form
    
    
    
    ```latexmath
    {\dfrac{N_1}{D_1 +
    \dfrac{N_2}{\ddots +
    \dfrac{N_K}{D_K}}}}
    ```
    
    
    
    a. Suppose that `n` and `d` are procedures of one argument (the term index :latexmath:`i`) that return the :latexmath:`N_i` and :latexmath:`D_i` of the terms of the continued fraction. Define a procedure`cont-frac` such that evaluating `(cont-frac n d k)` computes the value of the :latexmath:`k`-term finite continued fraction. Check your procedure by approximating :latexmath:`1/\phi` using
    
    ```scheme
    (cont-frac (lambda (i) 1.0)
               (lambda (i) 1.0)
               k)
    ```
    
    for successive values of `k`. How large must you make `k` in order to get an approximation that is accurate to 4 decimal places?
    b. If your `cont-frac`procedure generates a recursive process, write one that generates an iterative process. If it generates an iterative process, write one that generates a recursive process.

Context
: [Original page](../09-1-3-formulating-abstractions-with-higher-order-procedures.md)

Program
:
    ```scheme
    ; Exercise 1.37: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (cont-frac (lambda (i) 1.0)
    ;            (lambda (i) 1.0)
    ;            k)
    
    (define (run-exercise)
      (error "Exercise 1.37: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-37.test.scm

Solution
:
    **TP proposed solution**
    
    Define the suffix recursively as N(i)/(D(i)+suffix(i+1)), with suffix(k+1)=0. The iterative version walks i from k down to 1 with an accumulator initially zero. With all N,D equal to 1, the values converge to 1/φ; k=11 gives absolute error below 10^-4. Converting to inexact arithmetic is optional.
    
    ```scheme
    ::include{exercise-1-37.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (#t #t)
    ```

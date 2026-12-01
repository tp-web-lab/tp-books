---
math: latexmath
---

Title
: Exercise

Prompt
:
    Let :latexmath:`S` be a power series (exercise 3.59) whose constant term is 1. Suppose we want to find the power series :latexmath:`1/S`, that is, the series :latexmath:`X` such that :latexmath:`S\cdot X= 1`. Write :latexmath:`S=1+S_R` where :latexmath:`S_R` is the part of :latexmath:`S` after the constant term. Then we can solve for :latexmath:`X` as follows: 
    
    ```latexmath
    \begin{array}{rll} S \cdot X &=& 1 \\ (1+S_R)\cdot X &=& 1 \\ X + S_R \cdot X &=& 1 \\ X &=& 1 - S_R \cdot X \end{array}
    ```
    
     In other words, :latexmath:`X` is the power series whose constant term is 1 and whose higher-order terms are given by the negative of :latexmath:`S_R` times :latexmath:`X`. Use this idea to write a procedure`invert-unit-series` that computes :latexmath:`1/S` for a power series :latexmath:`S` with constant term 1. You will need to use `mul-series` from exercise 3.60.

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.61: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.61: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-61.test.scm

Solution
:
    **TP proposed solution**
    
    For S=1+xR, its inverse X satisfies X=1-xRX. Define X with head 1 and tail equal to -mul-series(R,X), where R is stream-cdr(S). The delayed recursive definition computes coefficients incrementally without dividing streams.
    
    ```scheme
    ::include{exercise-3-61.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 0 0 0 0)
    ```

---
math: latexmath
---

Title
: Exercise

Prompt
:
    a. The `sum`procedure is only the simplest of a vast number of similar abstractions that can be captured as higher-order procedures.:tp-ref:{href="^1-52"} Write an analogous procedure called:tp-ref:{href="!sicp-index-27372e529ebc983b" silent id="index-occ-0541"} `product` that returns the product of the values of a function at points over a given range. Show how to define:tp-ref:{href="!sicp-index-04b507d6d7964c5d" silent id="index-occ-0542"} `factorial` in terms of `product`. Also use `product` to compute approximations to:tp-ref:{href="!sicp-index-116102824214c779" silent id="index-occ-0543"} :latexmath:`\pi` using the formula:tp-ref:{href="^1-53"}
    
    
    
    ```latexmath
    \begin{array}{lll}
    \dfrac{\pi}{4} & = & \dfrac{2 \cdot 4\cdot 4\cdot 6\cdot 6\cdot 8\cdots}{3\cdot
    3\cdot 5\cdot 5\cdot 7\cdot 7\cdots}
    \end{array}
    ```
    
    
    
    b. If your `product`procedure generates a recursive process, write one that generates an iterative process. If it generates an iterative process, write one that generates a recursive process.

Context
: [Original page](../09-1-3-formulating-abstractions-with-higher-order-procedures.md)

Program
:
    ```scheme
    ; Exercise 1.31: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.31: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-31.test.scm

Solution
:
    **TP proposed solution**
    
    Use 1 as the product’s empty-range identity. The recursive step multiplies `(term a)` by the remaining product; the iterative step multiplies the accumulator and advances a. Factorial is the product of the identity function over 1…n. For π use four times the product of `4k(k+1)/(2k+1)^2`, k=1…n; this is the Wallis product arranged as in the exercise.
    
    ```scheme
    ::include{exercise-1-31.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (720 720 #t)
    ```

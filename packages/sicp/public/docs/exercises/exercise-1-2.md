---
math: latexmath
---

Title
: Exercise

Prompt
:
    Translate the following expression into prefix form :latexmath:`\begin{array}{l} \quad~~\dfrac{5+4+\left(2-\left(3-(6+\frac{4}{5})\right)\right)}{3 (6-2) (2-7)} \end{array}`

Context
: [Original page](../07-1-1-the-elements-of-programming.md)

Program
:
    ```scheme
    ; Exercise 1.2: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.2: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-2.test.scm

Solution
:
    **TP proposed solution**
    
    The numerator is `(+ 5 4 (- 2 (- 3 (+ 6 (/ 4 5)))))`; the denominator is `(* 3 (- 6 2) (- 2 7))`. Divide these expressions. With exact arithmetic the result is `-37/150`.
    
    ```scheme
    ::include{exercise-1-2.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    37/-150
    ```

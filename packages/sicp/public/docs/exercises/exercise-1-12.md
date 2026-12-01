---
math: latexmath
---

Title
: Exercise

Prompt
:
    The following pattern of numbers is called:tp-ref:{href="!sicp-index-d33fa2ca371664da" silent id="index-occ-0392"} *Pascal's triangle*.
    
    
    
    ```latexmath
    {
    \begin{array}{rrrrcrrrr}
    & & & & 1 & & & & \\
    & & &1 & &1 & & & \\
    & &1 & & 2 & &1 & & \\
    &1 & &3 & &3 & &1 & \\
    1 & & 4 & & 6 & & 4 & & 1 \\
    & & & & \ldots & & & &
    \end{array}}
    ```
    
    
    
    The numbers at the edge of the triangle are all 1, and each number inside the triangle is the sum of the two numbers above it.:tp-ref:{href="^1-36"} Write a procedure that computes elements of Pascal's triangle by means of a recursive process.

Context
: [Original page](../08-1-2-procedures-and-the-processes-they-generate.md)

Program
:
    ```scheme
    ; Exercise 1.12: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.12: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-12.test.scm

Solution
:
    **TP proposed solution**
    
    Number rows and columns from zero. Return 1 on the edges and the sum of the two entries above elsewhere; out-of-range columns return zero.
    
    ```scheme
    ::include{exercise-1-12.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 4 6 4 1)
    ```

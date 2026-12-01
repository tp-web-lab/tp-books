---
math: latexmath
---

Title
: Exercise

Prompt
:
    Modify `fixed-point` so that it prints the sequence of approximations it generates, using the primitive function `display` shown in exercise 1.22. Then find a solution to :latexmath:`x^x = 1000` by finding a fixed point of :latexmath:`x \mapsto \log(1000)/\log(x)`. (Use Scheme's primitive `log` procedure which computes natural logarithms.) Compare the number of steps this takes with and without average damping. (Note that you cannot start `fixed-point` with a guess of 1, as this would cause division by :latexmath:`\log(1)=0`.)

Context
: [Original page](../09-1-3-formulating-abstractions-with-higher-order-procedures.md)

Program
:
    ```scheme
    ; Exercise 1.36: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.36: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-36.test.scm

Solution
:
    **TP proposed solution**
    
    Print the current guess once per iteration before computing the next. Compare the fixed point of log(1000)/log(x), starting at a positive value other than 1, with the average-damped function `(x+log(1000)/log(x))/2`. Both approach about 4.5555357; damping substantially reduces the oscillation and number of iterations. Count steps using the same tolerance.
    
    ```scheme
    ::include{exercise-1-36.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```

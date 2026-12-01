---
math: latexmath
---

Title
: Exercise

Prompt
:
    A function :latexmath:`f` is defined by the rule that :latexmath:`f(n)=n` if :latexmath:`n < 3` and :latexmath:`f(n)={f(n-1)}+2f(n-2)+3f(n-3)` if :latexmath:`n\ge 3`. Write a procedure that computes :latexmath:`f` by means of a recursive process. Write a procedure that computes :latexmath:`f` by means of an iterative process.

Context
: [Original page](../08-1-2-procedures-and-the-processes-they-generate.md)

Program
:
    ```scheme
    ; Exercise 1.11: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.11: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-11.test.scm

Solution
:
    **TP proposed solution**
    
    The recursive version returns n for n<3, otherwise adds `f(n-1)`, twice `f(n-2)` and three times `f(n-3)`. For iteration, maintain a=f(k), b=f(k-1), c=f(k-2), initially (2,1,0) at k=2. Replace (a,b,c) with (a+2b+3c,a,b) until k=n. Both versions give 4, 11 and 25 for n=3,4,5; only the iterative version uses constant state.
    
    ```scheme
    ::include{exercise-1-11.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (335 335)
    ```

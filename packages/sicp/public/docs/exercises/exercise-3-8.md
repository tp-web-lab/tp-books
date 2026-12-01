---
math: latexmath
---

Title
: Exercise

Prompt
:
    When we defined the evaluation model in section 1.1.3, we said that the:tp-ref:{href="!sicp-index-7fd2a5db7ad853a6" silent id="index-occ-1628"}:tp-ref:{href="!sicp-index-8f16caacbb7295ec" silent id="index-occ-1629"} first step in evaluating an expression is to evaluate its subexpressions. But we never specified the order in which the subexpressions should be evaluated (e.g., left to right or right to left). When we introduce assignment, the order in which the arguments to a procedure are evaluated can make a difference to the result. Define a simple procedure`f` such that evaluating `(+ (f 0) (f 1))` will return 0 if the arguments to `+` are evaluated from left to right but will return 1 if the arguments are evaluated from right to left.

Context
: [Original page](../17-3-1-assignment-and-local-state.md)

Program
:
    ```scheme
    ; Exercise 3.8: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.8: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-8.test.scm

Solution
:
    **TP proposed solution**
    
    A procedure f can return the old state and then replace it with its argument, starting at zero. Then evaluating f(0) before f(1) yields 0+0, whereas evaluating f(1) before f(0) yields 0+1. This distinguishes operand orders but demonstrates precisely why portable Scheme code should not rely on such an order.
    
    ```scheme
    ::include{exercise-3-8.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (0 1)
    ```

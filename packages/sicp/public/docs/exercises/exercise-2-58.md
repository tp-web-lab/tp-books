---
math: latexmath
---

Title
: Exercise

Prompt
:
    Suppose we want to modify the differentiation program so that it works with ordinary mathematical notation, in which `+` and `*` are:tp-ref:{href="!sicp-index-0a1a1af58fa6f47e" silent id="index-occ-1132"}:tp-ref:{href="!sicp-index-5330d2dfd9a2fd63" silent id="index-occ-1133"} infix rather than prefix operators. Since the differentiation program is defined in terms of abstract data, we can modify it to work with different representations of expressions solely by changing the predicates, selectors, and constructors that define the representation of the algebraic expressions on which the differentiator is to operate.
    a. Show how to do this in order to differentiate algebraic expressions presented in infix form, such as `(x + (3 * (x + (y + 2))))`. To simplify the task, assume that `+` and `*` always take two arguments and that expressions are fully parenthesized.
    b. The problem becomes substantially harder if we allow standard algebraic notation, such as `(x + 3 * (x + y + 2))` which drops unnecessary parentheses and assumes that multiplication is done before addition. Can you design appropriate predicates, selectors, and constructors for this notation such that our derivative program still works?

Context
: [Original page](../13-2-3-symbolic-data.md)

Program
:
    ```scheme
    ; Exercise 2.58: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.58: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-58.test.scm

Solution
:
    **TP proposed solution**
    
    For fully parenthesized infix input, recognize an operator in cadr and select operands with car and caddr. For precedence-aware input, split at a top-level + first, then at a top-level *, recursively parsing the two sides; an embedded list is already a parenthesized subexpression. Associativity and simplification remain the responsibility of the constructors.
    
    ```scheme
    ::include{exercise-2-58.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    4
    ```

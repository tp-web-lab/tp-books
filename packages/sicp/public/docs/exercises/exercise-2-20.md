---
math: latexmath
---

Title
: Exercise

Prompt
:
    :tp-ref:{href="!sicp-index-a37772740f391a49" silent id="index-occ-0889"}:tp-ref:{href="!sicp-index-f9fcf194513f3d84" silent id="index-occ-0890"}:tp-ref:{href="!sicp-index-922d9039dc121191" silent id="index-occ-0891"}:tp-ref:{href="!sicp-index-84074b5d07e10c9e" silent id="index-occ-0892"} The procedures `+`, `*`, and `list` take arbitrary numbers of arguments. One way to define such procedures is to use `define` with *dotted-tail notation*. In a procedure definition, a parameter list that has a dot before the last parameter name indicates that, when the procedure is called, the initial parameters (if any) will have as values the initial arguments, as usual, but the final parameter's value will be a *list* of any remaining arguments. For instance, given the definition
    
    ```scheme
    (define (f x y . z) $\langle \textit{body} \rangle$)
    ```
    
    the procedure `f` can be called with two or more arguments. If we evaluate
    
    ```scheme
    (f 1 2 3 4 5 6)
    ```
    
    then in the body of `f`, `x` will be 1, `y` will be 2, and `z` will be the list `(3 4 5 6)`. Given the definition
    
    ```scheme
    (define (g . w) $\langle \textit{body} \rangle$)
    ```
    
    the procedure `g` can be called with zero or more arguments. If we evaluate
    
    ```scheme
    (g 1 2 3 4 5 6)
    ```
    
    then in the body of `g`, `w` will be the list `(1 2 3 4 5 6)`.:tp-ref:{href="^2-11"} Use this notation to write a procedure `same-parity` that takes one or more integers and returns a list of all the arguments that have the same even-odd parity as the first argument. For example,
    
    ```scheme
    ;; same-parity to be given by student
    ```
    
    ::: tp-scheme {mode="simple" id="example-037" title="Example 37" filename="example-037.scm" src="examples/example-037.scm" tracer query="(run-example)"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    (1 3 5 7)
    (2 4 6)
    ```
    
    </details>

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.20: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (f x y . z) $\langle \textit{body} \rangle$)
    ;
    ; (f 1 2 3 4 5 6)
    ;
    ; (define (g . w) $\langle \textit{body} \rangle$)
    ;
    ; (g 1 2 3 4 5 6)
    ;
    ; ;; same-parity to be given by student
    
    (define (run-exercise)
      (error "Exercise 2.20: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-20.test.scm

Solution
:
    **TP proposed solution**
    
    Use a dotted parameter list `(define (same-parity first . rest) ...)`. Filter rest by equality of their remainders modulo 2 with first, and cons first onto that filtered list. Compare `(modulo x 2)` rather than signed remainders if negative integers are accepted.
    
    ```scheme
    ::include{exercise-2-20.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((1 3 5 7) (2 4 6))
    ```

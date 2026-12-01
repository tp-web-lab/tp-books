---
math: latexmath
---

Title
: Exercise

Prompt
:
    Show how to extend the basic differentiator to handle more kinds of expressions.:tp-ref:{href="!sicp-index-368999d7f690d5f3" silent id="index-occ-1131"} For instance, implement the differentiation rule
    
    
    
    ```latexmath
    \begin{array}{lll}
    \dfrac {d(u^{n})}{dx} & = & nu^{n-1}\left( \dfrac{du}{dx}\right)
    \end{array}
    ```
    
    
    
    by adding a new clause to the `deriv` program and defining appropriate procedures`exponentiation?`,`base`, `exponent`, and `make-exponentiation`. (You may use the symbol `**` to denote exponentiation.) Build in the rules that anything raised to the power 0 is 1 and anything raised to the power 1 is the thing itself.

Context
: [Original page](../13-2-3-symbolic-data.md)

Program
:
    ```scheme
    ; Exercise 2.56: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.56: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-56.test.scm

Solution
:
    **TP proposed solution**
    
    Add exponentiation?, base, exponent and make-exponentiation. The constructor simplifies exponent 0 to 1 and exponent 1 to its base. A derivative branch for a constant exponent n returns n*u^(n-1)*deriv(u). This rule does not cover a variable exponent; differentiating u^v in general requires logarithms.
    
    ```scheme
    ::include{exercise-2-56.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (* 3 (** x 2))
    ```

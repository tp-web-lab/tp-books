---
math: latexmath
---

Title
: Exercise

Prompt
:
    Rewrite:tp-ref:{href="!sicp-index-40adf04156c27018" silent id="index-occ-2342"}:tp-ref:{href="!sicp-index-7b6f84084fab3a62" silent id="index-occ-2343"}:tp-ref:{href="!sicp-index-c73d463e39462dd9" silent id="index-occ-2344"} `eval` so that the dispatch is done in data-directed style. Compare this with the data-directed differentiation procedure of exercise 2.73. (You may use the `car` of a compound expression as the type of the expression, as is appropriate for the syntax implemented in this section.)

Context
: [Original page](../23-4-1-the-metacircular-evaluator.md)

Source
: [Editable project](exercise-4-3.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-3.test.scm

Solution
:
    **TP proposed solution**
    
    Keep literals and variables as special cases. For compound syntax, look up an evaluator by the expression’s tag in an operation table and call it with the expression and environment. Install methods for quote, set!, define, if, lambda, begin and cond. Preserve a separate fallback for untagged applications, or adopt an explicit call tag consistently.
    
    ```scheme
    ::include{exercise-4-3.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    49
    ```

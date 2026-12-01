---
math: latexmath
---

Title
: Exercise

Prompt
:
    When we implemented the Lisp evaluator in section 4.1, we saw how to use local environments to avoid:tp-ref:{href="!sicp-index-4b1f951aa29b12b9" silent id="index-occ-2957"}:tp-ref:{href="!sicp-index-a995f9b54991bfe1" silent id="index-occ-2958"} name conflicts between the parameters of procedures. For example, in evaluating
    
    ```scheme
    (define (square x)
      (* x x))
    
    (define (sum-of-squares x y)
      (+ (square x) (square y)))
    
    (sum-of-squares 3 4)
    ```
    
    there is no confusion between the `x` in `square` and the `x` in `sum-of-squares`, because we evaluate the body of each procedure in an environment that is specially constructed to contain bindings for the local variables. In the query system, we used a different strategy to avoid name conflicts in applying rules. Each time we apply a rule we rename the variables with new names that are guaranteed to be unique. The analogous strategy for the Lisp evaluator would be to do away with local environments and simply rename the variables in the body of a procedure each time we apply the procedure.
    
    Implement for the query language a rule-application method that uses environments rather than renaming. See if you can build on your environment structure to create constructs in the query language for dealing with large systems, such as the rule analog of:tp-ref:{href="!sicp-index-4d2765fce16c51d5" silent id="index-occ-2959"}:tp-ref:{href="!sicp-index-f14ebcbde18083f6" silent id="index-occ-2960"}:tp-ref:{href="!sicp-index-c71326d4c7d6bd07" silent id="index-occ-2961"}:tp-ref:{href="!sicp-index-7e9764ba06718a9e" silent id="index-occ-2962"} block-structured procedures. Can you relate any of this to the problem of making deductions in a context (e.g., "If I supposed that :latexmath:`P` were true, then I would be able to deduce :latexmath:`A` and :latexmath:`B`.") as a method of problem solving? (This problem is open-ended.)

Context
: [Original page](../26-4-4-logic-programming.md)

Source
: [Editable project](exercise-4-80.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-80.test.scm

Solution
:
    **TP proposed solution**
    
    Give each rule invocation a fresh frame of variable cells. Unification binds the cells rather than changing variable names in the rule text. The assuming construct extends the current fact context for its nested goal; the added hypotheses do not escape that query. The tests reuse the same variable names in recursive calls and check that a temporary parent fact is absent afterward.
    
    ```scheme
    ::include{exercise-4-80.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (((ancestor alice bob) (ancestor alice carol)) 1 ())
    ```

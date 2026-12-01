---
math: latexmath
---

Title
: Exercise

Prompt
:
    The internal:tp-ref:{href="!sicp-index-a972b69e2a8a7a89" silent id="index-occ-1375"}:tp-ref:{href="!sicp-index-85d2886b046a8f84" silent id="index-occ-1376"}:tp-ref:{href="!sicp-index-4546abb706d61fc0" silent id="index-occ-1377"}:tp-ref:{href="!sicp-index-1bcc10ef4ee2789e" silent id="index-occ-1378"}:tp-ref:{href="!sicp-index-a2a334e5a3d96cb9" silent id="index-occ-1379"}:tp-ref:{href="!sicp-index-51b631f8e9b40d26" silent id="index-occ-1380"}:tp-ref:{href="!sicp-index-3bbbbd42c8a114c6" silent id="index-occ-1381"} procedures in the `scheme-number` package are essentially nothing more than calls to the primitive procedures`+`, `-`, etc. It was not possible to use the primitives of the language directly because our type-tag system requires that each data object have a type attached to it. In fact, however, all Lisp implementations do have a type system, which they use internally. Primitive predicates such as `symbol?` and `number?` determine whether data objects have particular types. Modify the definitions of `type-tag`,`contents`, and `attach-tag` from section 2.4.2 so that our generic system takes advantage of Scheme's internal type system. That is to say, the system should work as before except that ordinary numbers should be represented simply as Scheme numbers rather than as pairs whose `car` is the symbol `scheme-number`.

Context
: [Original page](../15-2-5-systems-with-generic-operations.md)

Program
:
    ```scheme
    ; Exercise 2.78: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.78: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-78.test.scm

Solution
:
    **TP proposed solution**
    
    Make attach-tag return the unwrapped content for scheme-number and a tagged pair for other types. type-tag returns scheme-number for numbers and car for tagged pairs; contents returns the number itself or cdr. Reject other untagged values. This keeps host numbers compatible with generic arithmetic.
    
    ```scheme
    ::include{exercise-2-78.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (scheme-number 42 42)
    ```

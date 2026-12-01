---
math: latexmath
---

Title
: Exercise

Prompt
:
    :tp-ref:{href="!sicp-index-a2645cab89a8fe38" silent id="index-occ-1420"}:tp-ref:{href="!sicp-index-408d3f1da6a2b01a" silent id="index-occ-1421"} This section mentioned a method for "simplifying" a data object by lowering it in the tower of types as far as possible. Design a procedure`drop` that accomplishes this for the tower described in exercise 2.83. The key is to decide, in some general way, whether an object can be lowered. For example, the complex number :latexmath:`1.5+0i` can be lowered as far as `real`, the complex number :latexmath:`1+0i` can be lowered as far as `integer`, and the complex number :latexmath:`2+3i` cannot be lowered at all. Here is a plan for determining whether an object can be lowered: Begin by defining a generic operation `project` that "pushes" an object down in the tower. For example, projecting a complex number would involve throwing away the imaginary part. Then a number can be dropped if, when we `project` it and `raise` the result back to the type we started with, we end up with something equal to what we started with. Show how to implement this idea in detail, by writing a `drop`procedure that drops an object as far as possible. You will need to design the various projection operations:tp-ref:{href="^2-53"} and install `project` as a generic operation in the system. You will also need to make use of a generic equality predicate, such as described in exercise 2.79. Finally, use `drop` to rewrite `apply-generic` from exercise 2.84 so that it "simplifies" its answers.

Context
: [Original page](../15-2-5-systems-with-generic-operations.md)

Program
:
    ```scheme
    ; Exercise 2.85: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.85: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-85.test.scm

Solution
:
    **TP proposed solution**
    
    Project one level downward, raise that projection back and compare it generically to the original. Drop only if the round trip is equal, then repeat. For example, a complex number projects to its real part; it drops only if its imaginary component is zero. Projection must not silently lose nonintegral or inexact information. Do not recursively drop the results of raise/project while deciding a round trip.
    
    ```scheme
    ::include{exercise-2-85.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((integer 2) (rational 3 2))
    ```

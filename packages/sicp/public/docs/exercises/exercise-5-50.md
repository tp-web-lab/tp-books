---
math: latexmath
---

Title
: Exercise

Prompt
:
    Use the compiler to compile the:tp-ref:{href="!sicp-index-f9798758afae4d9d" silent id="index-occ-3544"} metacircular evaluator of section 4.1 and run this program using the register-machine simulator. (To compile more than one definition at a time, you can package the definitions in a `begin`.) The resulting interpreter will run very slowly because of the multiple levels of interpretation, but getting all the details to work is an instructive exercise.
    
    <!-- tp-exercise-runtime-warning -->
    **Execution time:** Compiling and running the metacircular evaluator can take several minutes. Please wait for execution to finish.
    <!-- /tp-exercise-runtime-warning -->

Context
: [Original page](../32-5-5-compilation.md)

Source
: [Editable project](exercise-5-50.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-50.test.scm

Solution
:
    **TP proposed solution**
    
    Compile a begin containing all metacircular-evaluator definitions, including its primitive environment setup, and execute it on the simulator. Protect access to the underlying apply primitive before defining the evaluator’s own apply. Then invoke the compiled evaluator on expressions with its persistent global environment. The simulator and compiler must implement every primitive used by that evaluator, including input/output if its interactive driver is used.
    
    ```scheme
    ::include{exercise-5-50.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (120 7)
    ```

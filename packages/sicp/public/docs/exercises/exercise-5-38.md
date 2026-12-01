---
math: latexmath
---

Title
: Exercise

Prompt
:
    Our compiler is clever about avoiding unnecessary stack operations, but it is not clever at all when it comes to compiling calls to the primitive procedures of the language in terms of the primitive operations supplied by the machine. For example, consider how much code is compiled to compute `(+ a 1)`: The code sets up an argument list in `argl`, puts the primitive addition procedure (which it finds by looking up the symbol `+` in the environment) into `proc`, and tests whether the procedure is primitive or compound. The compiler always generates code to perform the test, as well as code for primitive and compound branches (only one of which will be executed). We have not shown the part of the controller that implements primitives, but we presume that these instructions make use of primitive arithmetic operations in the machine's data paths. Consider how much less code would be generated if the compiler could:tp-ref:{href="!sicp-index-cb77c4e7ee6e70e6" silent id="index-occ-3494"}:tp-ref:{href="!sicp-index-0a656af43371efe6" silent id="index-occ-3495"} *open-code* primitives—that is, if it could generate code to directly use these primitive machine operations. The expression `(+ a 1)` might be compiled into something as simple as:tp-ref:{href="^5-41"}
    
    ```scheme
    (assign val (op lookup-variable-value) (const a) (reg env))
    (assign val (op +) (reg val) (const 1))
    ```
    
    In this exercise we will extend our compiler to support open coding of selected primitives. Special-purpose code will be generated for calls to these primitive procedures instead of the general procedure-application code. In order to support this, we will augment our machine with special argument registers `arg1` and `arg2`. The primitive arithmetic operations of the machine will take their inputs from `arg1` and `arg2`. The results may be put into `val`, `arg1`, or `arg2`.
    
    The compiler must be able to recognize the application of an open-coded primitive in the source program. We will augment the dispatch in the `compile`procedure to recognize the names of these primitives in addition to the:tp-ref:{href="!sicp-index-66172c1e0b2f09e7" silent id="index-occ-3496"} reserved words (the special forms) it currently recognizes.:tp-ref:{href="^5-42"} For each special form our compiler has a code generator. In this exercise we will construct a family of code generators for the open-coded primitives.
    a. The open-coded primitives, unlike the special forms, all need their operands evaluated. Write a code generator `spread-arguments` for use by all the open-coding code generators. `Spread-arguments` should take an operand list and compile the given operands targeted to successive argument registers. Note that an operand may contain a call to an open-coded primitive, so argument registers will have to be preserved during operand evaluation.
    b. For each of the primitive procedures`=`,`*`, `-`, and `+`, write a code generator that takes a combination with that operator, together with a target and a linkage descriptor, and produces code to spread the arguments into the registers and then perform the operation targeted to the given target with the given linkage. You need only handle expressions with two operands. Make `compile` dispatch to these code generators.
    c. Try your new compiler on the `factorial` example. Compare the resulting code with the result produced without open coding.

Context
: [Original page](../32-5-5-compilation.md)

Source
: [Editable project](exercise-5-38.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-38.test.scm

Solution
:
    **TP proposed solution**
    
    Recognize unshadowed primitive operator names at compile time. Compile their operands into temporary registers, then emit direct machine-operation assignments instead of generic procedure application. Support the required arities, and preserve temporaries when an operand itself calls a procedure. Calls to a lexically rebound +,*,= or - must use ordinary application.
    
    ```scheme
    ::include{exercise-5-38.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    35
    ```

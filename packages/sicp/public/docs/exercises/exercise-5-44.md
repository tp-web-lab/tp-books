---
math: latexmath
---

Title
: Exercise

Prompt
:
    In this section we have focused on the use of the compile-time environment to produce lexical addresses. But there are other uses for compile-time environments. For instance, in exercise 5.38 we increased the efficiency of compiled code by:tp-ref:{href="!sicp-index-cf77026b0b45220f" silent id="index-occ-3514"}:tp-ref:{href="!sicp-index-ae566cd70fe5c186" silent id="index-occ-3515"}:tp-ref:{href="!sicp-index-66172c1e0b2f09e7" silent id="index-occ-3516"}:tp-ref:{href="!sicp-index-1922971b4938c83d" silent id="index-occ-3517"} open-coding primitive procedures. Our implementation treated the names of open-coded procedures as reserved words. If a program were to rebind such a name, the mechanism described in exercise 5.38 would still open-code it as a primitive, ignoring the new binding. For example, consider the procedure
    
    ```scheme
    (lambda (+ * a b x y)
      (+ (* a x) (* b y)))
    ```
    
    which computes a linear combination of `x` and `y`. We might call it with arguments `+matrix`, `*matrix`, and four matrices, but the open-coding compiler would still open-code the `+` and the `*` in `(+ (* a x) (* b y))` as primitive `+` and `*`. Modify the open-coding compiler to consult the compile-time environment in order to compile the correct code for expressions involving the names of primitive procedures. (The code will work correctly as long as the program does not `define` or `set!` these names.)

Context
: [Original page](../32-5-5-compilation.md)

Source
: [Editable project](exercise-5-44.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-44.test.scm

Solution
:
    **TP proposed solution**
    
    Before open-coding a primitive name, ask find-variable whether that name is lexically bound. If it is, compile a normal procedure application. Only an unshadowed primitive binding may be open-coded; if global rebinding is permitted, require an additional binding guarantee or guarded dispatch.
    
    ```scheme
    ::include{exercise-5-44.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    5
    ```

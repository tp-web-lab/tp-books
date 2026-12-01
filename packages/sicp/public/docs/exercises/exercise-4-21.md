---
math: latexmath
---

Title
: Exercise

Prompt
:
    Because internal definitions look sequential but are actually simultaneous, some people prefer to avoid them entirely, and use the special form:tp-ref:{href="!sicp-index-1bb814dfa48021cd" silent id="index-occ-2462"}:tp-ref:{href="!sicp-index-609a6f2ba5633550" silent id="index-occ-2463"} `letrec` instead. `Letrec` looks like `let`, so it is not surprising that the variables it binds are bound simultaneously and have the same scope as each other. The sample procedure `f` above can be written without internal definitions, but with exactly the same meaning, as
    
    ```scheme
    (define (f x)
       (letrec ((even?
                   (lambda (n)
                      (if (= n 0)
                          true
                          (odd? (- n 1)))))
                (odd?
                   (lambda (n)
                      (if (= n 0)
                          false
                          (even? (- n 1))))))
          $\langle$rest of body of$\rangle$ f))
    ```
    
    `Letrec` expressions, which have the form
    
    ```scheme
    (letrec ((var$_{1}$ exp$_{1}$) $\ldots$ (var$_{n}$ exp$_{n}$))
        body)
    ```
    
    are a variation on `let` in which the expressions *exp:latexmath:`_{k}`* that provide the initial values for the variables *var:latexmath:`_{k}`* are evaluated in an environment that includes all the `letrec` bindings. This permits recursion in the bindings, such as the mutual recursion of `even?` and `odd?` in the example above, or the evaluation of 10:tp-ref:{href="!sicp-index-635b994ec2cc8d80" silent id="index-occ-2464"} factorial with
    
    ```scheme
    (letrec ((fact
                (lambda (n)
                   (if (= n 1)
                       1
                       (* n (fact (- n 1)))))))
            (fact 10))
    ```
    
    a. Implement `letrec` as a derived expression, by transforming a `letrec` expression into a `let` expression as shown in the text above or in exercise 4.19. That is, the `letrec` variables should be created with a `let` and then be assigned their values with `set!`.
    b. Louis Reasoner is confused by all this fuss about internal definitions. The way he sees it, if you don't like to use `define` inside a procedure, you can just use `let`. Illustrate what is loose about his reasoning by drawing an environment diagram that shows the environment in which the :latexmath:`\langle`rest of body of:latexmath:`\rangle``f` is evaluated during evaluation of the expression `(f 5)`, with `f` defined as in this exercise. Draw an environment diagram for the same evaluation, but with `let` in place of `letrec` in the definition of `f`.

Context
: [Original page](../23-4-1-the-metacircular-evaluator.md)

Source
: [Editable project](exercise-4-21.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-21.test.scm

Solution
:
    **TP proposed solution**
    
    Transform letrec to a let binding every variable to an unassigned marker, followed by assignments of the initializers and then the body. Unlike ordinary let, initializer closures capture the environment already containing all names. Reading a binding before its assignment is an error; the transformation therefore supports mutual procedure recursion without implying arbitrary cyclic eager values.
    
    ```scheme
    ::include{exercise-4-21.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    120
    ```

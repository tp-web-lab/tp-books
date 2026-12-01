---
math: latexmath
---

Title
: Exercise

Prompt
:
    "Named `let`" is a variant of:tp-ref:{href="!sicp-index-cc7a0cddd5090511" silent id="index-occ-2355"}:tp-ref:{href="!sicp-index-2e0120d7aac69ec1" silent id="index-occ-2356"}:tp-ref:{href="!sicp-index-2154807718101941" silent id="index-occ-2357"}:tp-ref:{href="!sicp-index-c9496dd9d0ff1f44" silent id="index-occ-2358"} `let` that has the form
    
    ```scheme
    (let var bindings body)
    ```
    
    The *bindings* and *body* are just as in ordinary `let`, except that *var* is bound within *body* to a procedure whose body is *body* and whose parameters are the variables in the *bindings*. Thus, one can repeatedly execute the *body* by invoking the procedure named *var*. For example, the iterative Fibonacci procedure (section 1.2.2) can be rewritten using named `let` as follows::tp-ref:{href="!sicp-index-f9b0a3c9a190464b" silent id="index-occ-2359"}
    
    ```scheme
    (define (fib n)
      (let fib-iter ((a 1)
                     (b 0)
                     (count n))
        (if (= count 0)
            b
            (fib-iter (+ a b) a (- count 1)))))
    ```
    
    Modify `let->combination` of exercise 4.6 to also support named `let`.

Context
: [Original page](../23-4-1-the-metacircular-evaluator.md)

Source
: [Editable project](exercise-4-8.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-8.test.scm

Solution
:
    **TP proposed solution**
    
    Translate named let into a locally defined recursive procedure plus its initial call. Evaluate the initial arguments in the outer environment before introducing the loop name, so the name does not incorrectly shadow a variable used by an initializer. A lambda wrapping the recursive definition can provide the local scope.
    
    ```scheme
    ::include{exercise-4-8.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    120
    ```

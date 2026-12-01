---
math: latexmath
---

Title
: Exercise

Prompt
:
    Specify register machines that implement each of the following procedures. For each machine, write a controller instruction sequence and draw a diagram showing the data paths.
    a. Recursive exponentiation::tp-ref:{href="!sicp-index-d760ed90eb22750d" silent id="index-occ-3041"}
    
    ```scheme
    (define (expt b n)
      (if (= n 0)
          1
          (* b (expt b (- n 1)))))
    ```
    
    b. Iterative exponentiation:
    
    ```scheme
    (define (expt b n)
      (define (expt-iter counter product)
        (if (= counter 0)
            product
            (expt-iter (- counter 1) (* b product))))
      (expt-iter n 1))
    ```

Context
: [Original page](../28-5-1-designing-register-machines.md)

Source
: [Editable project](exercise-5-4.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-4.test.scm

Solution
:
    **TP proposed solution**
    
    The recursive exponent machine saves the continuation and n before decrementing n and recurring, then restores them and multiplies the returned value by b. The iterative machine maintains product and a counter, multiplying and decrementing until the counter is zero; it needs no stack. Both return 1 for exponent zero.
    
    ```scheme
    ::include{exercise-5-4.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((32 (10 10 0)) (32 (0 0 0)) (1 (0 0 0)))
    ```

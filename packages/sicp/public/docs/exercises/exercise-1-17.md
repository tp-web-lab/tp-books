---
math: latexmath
---

Title
: Exercise

Prompt
:
    The exponentiation algorithms in this section are based on performing exponentiation by means of repeated multiplication. In a similar way, one can perform integer multiplication by means of repeated addition. The following multiplication procedure (in which it is assumed that our language can only add, not multiply) is analogous to the `expt`procedure:
    
    ```scheme
    (define (* a b)
      (if (= b 0)
          0
          (+ a (* a (- b 1)))))
    ```
    
    This algorithm takes a number of steps that is linear in `b`. Now suppose we include, together with addition, operations`double`, which doubles an integer, and `halve`, which divides an (even) integer by 2. Using these, design a multiplication procedure analogous to `fast-expt` that uses a logarithmic number of steps.

Context
: [Original page](../08-1-2-procedures-and-the-processes-they-generate.md)

Program
:
    ```scheme
    ; Exercise 1.17: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (* a b)
    ;   (if (= b 0)
    ;       0
    ;       (+ a (* a (- b 1)))))
    
    (define (run-exercise)
      (error "Exercise 1.17: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-17.test.scm

Solution
:
    **TP proposed solution**
    
    For nonnegative integer b, use product(a,0)=0, product(a,b)=2*product(a,b/2) for even b, and a+product(a,b-1) otherwise. The doubling step is addition, `(+ x x)`, and halving is division by 2 on an even integer. This recursive multiplication takes logarithmically many steps.
    
    ```scheme
    ::include{exercise-1-17.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (221 -30)
    ```

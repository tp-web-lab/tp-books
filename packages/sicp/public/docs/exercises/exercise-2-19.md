---
math: latexmath
---

Title
: Exercise

Prompt
:
    Consider the:tp-ref:{href="!sicp-index-c2f7f7a2fae971e9" silent id="index-occ-0888"} change-counting program of section 1.2.2. It would be nice to be able to easily change the currency used by the program, so that we could compute the number of ways to change a British pound, for example. As the program is written, the knowledge of the currency is distributed partly into the procedure`first-denomination` and partly into the procedure`count-change` (which knows that there are five kinds of U.S. coins). It would be nicer to be able to supply a list of coins to be used for making change.
    
    We want to rewrite the procedure`cc` so that its second argument is a list of the values of the coins to use rather than an integer specifying which coins to use. We could then have lists that defined each kind of currency:
    
    ```scheme
    (define us-coins (list 50 25 10 5 1))
    
    (define uk-coins (list 100 50 20 10 5 2 1))
    ```
    
    We could then call `cc` as follows:
    
    ::: tp-scheme {mode="simple" id="example-036" title="Example 36" filename="example-036.scm" src="examples/example-036.scm" tracer query="(cc 100 us-coins)"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    292
    ```
    
    </details>
    
    To do this will require changing the program `cc` somewhat. It will still have the same form, but it will access its second argument differently, as follows:
    
    ```scheme
    (define (cc amount coin-values)
      (cond ((= amount 0) 1)
            ((or (< amount 0) (no-more? coin-values)) 0)
            (else
             (+ (cc amount
                    (except-first-denomination coin-values))
                (cc (- amount
                       (first-denomination coin-values))
                    coin-values)))))
    ```
    
    Define the procedures`first-denomination`,`except-first-denomination`, and `no-more?` in terms of primitive operations on list structures. Does the order of the list `coin-values` affect the answer produced by `cc`? Why or why not?

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.19: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define us-coins (list 50 25 10 5 1))
    ; 
    ; (define uk-coins (list 100 50 20 10 5 2 1))
    ;
    ; (define (cc amount coin-values)
    ;   (cond ((= amount 0) 1)
    ;         ((or (< amount 0) (no-more? coin-values)) 0)
    ;         (else
    ;          (+ (cc amount
    ;                 (except-first-denomination coin-values))
    ;             (cc (- amount
    ;                    (first-denomination coin-values))
    ;                 coin-values)))))
    
    (define (run-exercise)
      (error "Exercise 2.19: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-19.test.scm

Solution
:
    **TP proposed solution**
    
    Define no-more? as null?, first-denomination as car, and except-first-denomination as cdr. The recursive count includes the solutions omitting the first coin and the solutions using at least one of that coin. The order of the denominations does not affect the count, because each combination has one decomposition by multiplicities. Duplicate denominations would overcount. For half-unit coins, scale all amounts by two to retain integers.
    
    ```scheme
    ::include{exercise-2-19.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (10 10)
    ```

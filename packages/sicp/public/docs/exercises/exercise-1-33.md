---
math: latexmath
---

Title
: Exercise

Prompt
:
    You can obtain an even more general version of:tp-ref:{href="!sicp-index-c5eb0b5908f2fff1" silent id="index-occ-0548"} `accumulate` (exercise 1.32) by introducing the notion of a:tp-ref:{href="!sicp-index-0e1e9caa4953f85a" silent id="index-occ-0549"} *filter* on the terms to be combined. That is, combine only those terms derived from values in the range that satisfy a specified condition. The resulting:tp-ref:{href="!sicp-index-c5eb0b5908f2fff1" silent id="index-occ-0550"} `filtered-accumulate` abstraction takes the same arguments as accumulate, together with an additional predicate of one argument that specifies the filter. Write `filtered-accumulate` as a procedure. Show how to express the following using `filtered-accumulate`:
    a. the sum of the squares of the prime numbers in the interval :latexmath:`a` to :latexmath:`b` (assuming that you have an `prime?` predicate already written)
    b. the product of all the positive integers less than :latexmath:`n` that are:tp-ref:{href="!sicp-index-b16ddd976c59d187" silent id="index-occ-0551"} relatively prime to :latexmath:`n` (i.e., all positive integers :latexmath:`i < n` such that :latexmath:`\textrm{GCD}(i,n)=1`).

Context
: [Original page](../09-1-3-formulating-abstractions-with-higher-order-procedures.md)

Program
:
    ```scheme
    ; Exercise 1.33: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.33: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-33.test.scm

Solution
:
    **TP proposed solution**
    
    Test each index before combining its term; rejected indices advance without changing the accumulator. To sum prime squares, use the prime predicate, square, + and 0. To multiply positive integers below n relatively prime to n, use the predicate `(= (gcd k n) 1)`, identity, * and 1.
    
    ```scheme
    ::include{exercise-1-33.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (87 189)
    ```

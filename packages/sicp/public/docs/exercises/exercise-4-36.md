---
math: latexmath
---

Title
: Exercise

Prompt
:
    Write a procedure `an-integer-between` that returns an integer between two given bounds. This can be used to implement a procedure that finds:tp-ref:{href="!sicp-index-1dec7d66eaf200bf" silent id="index-occ-2628"}:tp-ref:{href="!sicp-index-690a67547ca38082" silent id="index-occ-2629"} Pythagorean triples, i.e., triples of integers :latexmath:`(i,j,k)` between the given bounds such that :latexmath:`i \leq j` and :latexmath:`i^2 + j^2 =k^2`, as follows:
    
    ```scheme
    (define (a-pythagorean-triple-between low high)
      (let ((i (an-integer-between low high)))
        (let ((j (an-integer-between i high)))
          (let ((k (an-integer-between j high)))
            (require (= (+ (* i i) (* j j)) (* k k)))
            (list i j k)))))
    ```

Context
: [Original page](../25-4-3-variations-on-a-scheme-nondeterministic-computing.md)

Source
: [Editable project](exercise-4-36.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-36.test.scm

Solution
:
    **TP proposed solution**
    
    Require low≤high, then choose `(amb low (an-integer-between (+ low 1) high))`. When the range is exhausted, require fails and backtracking explores the remaining choices. The Pythagorean generator chooses i, then j≥i, then k≥j within the given bound and requires i²+j²=k².
    
    ```scheme
    ::include{exercise-4-36.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((3 4 5))
    ```

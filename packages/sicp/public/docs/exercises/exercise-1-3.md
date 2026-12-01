---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define a procedure that takes three numbers as arguments and returns the sum of the squares of the two larger numbers.

Context
: [Original page](../07-1-1-the-elements-of-programming.md)

Program
:
    ```scheme
    ; Exercise 1.3: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.3: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-3.test.scm

Solution
:
    **TP proposed solution**
    
    Subtract the square of the smallest argument from the sum of all three squares. This handles ties and negative numbers without treating “larger” as “larger absolute value”.
    
    ```scheme
    ::include{exercise-1-3.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (13 5 8)
    ```

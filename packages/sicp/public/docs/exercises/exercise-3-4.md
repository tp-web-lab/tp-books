---
math: latexmath
---

Title
: Exercise

Prompt
:
    Modify the `make-account`procedure of exercise 3.3 by adding another local state variable so that, if an account is accessed more than seven consecutive times with an incorrect password, it invokes the procedure`call-the-cops`.

Context
: [Original page](../17-3-1-assignment-and-local-state.md)

Program
:
    ```scheme
    ; Exercise 3.4: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.4: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-4.test.scm

Solution
:
    **TP proposed solution**
    
    Maintain a consecutive-failure count. Increment it on an invalid password and call call-the-cops when it exceeds seven; a valid password resets it to zero before dispatch. Keep the counter local to each account. A browser demonstration should represent call-the-cops by a message, not by an external action.
    
    ```scheme
    ::include{exercise-3-4.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    "Call the cops"
    ```

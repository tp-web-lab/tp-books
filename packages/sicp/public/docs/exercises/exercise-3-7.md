---
math: latexmath
---

Title
: Exercise

Prompt
:
    Consider the bank account objects created by `make-account`, with the password modification described in exercise 3.3. Suppose that our banking system requires the ability to make:tp-ref:{href="!sicp-index-464ad201324e0487" silent id="index-occ-1626"} joint accounts. Define a procedure:tp-ref:{href="!sicp-index-208e3773a1392aa7" silent id="index-occ-1627"}`make-joint` that accomplishes this. `Make-joint` should take three arguments. The first is a password-protected account. The second argument must match the password with which the account was defined in order for the `make-joint` operation to proceed. The third argument is a new password. `Make-joint` is to create an additional access to the original account using the new password. For example, if `peter-acc` is a bank account with password `open-sesame`, then
    
    ```scheme
    (define paul-acc
      (make-joint peter-acc 'open-sesame 'rosebud))
    ```
    
    will allow one to make transactions on `peter-acc` using the name `paul-acc` and the password `rosebud`. You may wish to modify your solution to exercise 3.3 to accommodate this new feature.

Context
: [Original page](../17-3-1-assignment-and-local-state.md)

Program
:
    ```scheme
    ; Exercise 3.7: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define paul-acc
    ;   (make-joint peter-acc 'open-sesame 'rosebud))
    
    (define (run-exercise)
      (error "Exercise 3.7: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-7.test.scm

Solution
:
    **TP proposed solution**
    
    Validate the old password with the underlying account and return a dispatch closure accepting the new password. Successful requests delegate to the original account with the old password, so both interfaces share the same balance. Provide a side-effect-free password-check operation or an explicit validation method; failed construction must not create an apparently valid joint account.
    
    ```scheme
    ::include{exercise-3-7.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (80 85)
    ```

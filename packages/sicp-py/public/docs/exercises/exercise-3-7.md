---
math: latexmath
---

Title
: Exercise 3.7

Prompt
:
    Consider the bank account objects created by <code>make_account</code>, with the password modification described in exercise <a href="../3.1.1.md#ex-3.3">3.3</a>. Suppose that our banking system requires the ability to make joint accounts. Define a function<code>make_joint</code> that accomplishes this. The function <code>make_joint</code> should take three arguments. The first is a password-protected account. The second argument must match the password with which the account was defined in order for the <code>make_joint</code> operation to proceed. The third argument is a new password. The function <code>make_joint</code> is to create an additional access to the original account using the new password. For example, if <code>peter_acc</code> is a bank account with password <code>&#x27;open sesame&#x27;</code>, then 
    
    ```python
    paul_acc = make_joint(peter_acc, 'open sesame', 'rosebud')
    ```
    
     will allow one to make transactions on <code>peter_acc</code> using the name <code>paul_acc</code> and the password <code>&#x27;rosebud&#x27;</code>. You may wish to modify your solution to exercise <a href="../3.1.1.md#ex-3.3">3.3</a> to accommodate this new feature.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        a = make_account(100, 'eva')
        a('eva', 'withdraw')(50)
        print(a('ben', 'withdraw')(40))
        peter_acc = make_account(100, 'open sesame')
        peter_acc('open sesame', 'withdraw')(10)
        peter_acc('ben', 'withdraw')(40)
        paul_acc = make_joint(peter_acc, 'open sesame', 'rosebud')
        return paul_acc('rosebud', 'withdraw')(50)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-7.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-3-7.solution.py mode=raw}
    ```

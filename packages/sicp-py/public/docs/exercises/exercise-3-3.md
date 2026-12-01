---
math: latexmath
---

Title
: Exercise 3.3

Prompt
:
    Modify the <code>make_account</code>function so that it creates password-protected accounts. That is, <code>make_account</code> should take a string as an additional argument, as in 
    
    ```python
    acc = make_account(100, 'secret password')
    ```
    
     The resulting account object should process a request only if it is accompanied by the password with which the account was created, and should otherwise return a complaint: 
    
    ```python
    print(acc('secret password', 'withdraw')(40))
    ```
    
    
    
    ```text
    60
    ```
    
    
    
    ```python
    print(acc('some other password', 'deposit')(40))
    ```
    
    
    
    ```text
    Incorrect password
    ```
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        a = make_account(100, 'eva')
        a('eva', 'withdraw')(50)
        return a('ben', 'withdraw')(40)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-3.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-3-3.solution.py mode=raw}
    ```

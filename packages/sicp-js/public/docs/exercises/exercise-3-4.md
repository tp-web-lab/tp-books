---
math: latexmath
---

Title
: Exercise 3.4

Prompt
:
    Modify the <code>make_account</code>function of exercise <a href="../3.1.1.md#ex-3.3">3.3</a> by adding another local state variable so that, if an account is accessed more than seven consecutive times with an incorrect password, it invokes the function<code>call_the_cops</code>.

Program
:
    ```javascript
    function run_exercise() {
      throw new Error("Implement this exercise");
    }
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-4.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-3-4.solution.js mode=raw}
    ```

    <span id="example-3.1.1-34"></span>
    
    
    
    ```javascript
    function call_the_cops(reason) {
        return "calling the cops because " + reason;
    }
    function make_account(balance, p) {
    
        let invalid_attempts = 0; //initializes to 0
    
        function withdraw(amount) {
            if (balance >= amount) {
                balance = balance - amount;
                return balance;
            } else {
                return "Insufficient funds";
            }
        }
    
        function deposit(amount) {
            balance = balance + amount;
            return balance;
        }
    
        function calling_the_cops(_) {
            return call_the_cops("you have exceeded " +
                                 "the max no of failed attempts");
        }
    
        function dispatch(m, q) {
            if (invalid_attempts > 7) {
                return calling_the_cops;
            } else if (p === q) {
                invalid_attempts = 0; // reset after a correct password
                return m === "withdraw"
                       ? withdraw
                       : m === "deposit"
                       ? deposit
                       : "Unknown request: make_account";
            } else {
                invalid_attempts = invalid_attempts + 1;
                if (invalid_attempts > 7) {
                    return calling_the_cops;
                } else {
                    return x => "Incorrect Password";
                }
            }
        }
        
        return dispatch;
    
    }
    ```

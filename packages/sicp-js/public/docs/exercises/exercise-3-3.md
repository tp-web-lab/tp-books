---
math: latexmath
---

Title
: Exercise 3.3

Prompt
:
    Modify the <code>make_account</code>function so that it creates password-protected accounts. That is, <code>make_account</code> should take a string as an additional argument, as in 
    
    <span id="example-3.1.1-30"></span>
    
    
    
    ```javascript
    const acc = make_account(100, "secret password");
    ```
    
     The resulting account object should process a request only if it is accompanied by the password with which the account was created, and should otherwise return a complaint: 
    
    <span id="example-3.1.1-31"></span>
    
    
    
    ```javascript
    acc("secret password", "withdraw")(40);
    ```
    
    
    
    ```text
    60
    ```
    
    
    
    <span id="example-3.1.1-32"></span>
    
    
    
    ```javascript
    acc("some other password", "deposit")(40);
    ```
    
    
    
    ```text
    "Incorrect password"
    ```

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
: `exercise-3-3.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-3-3.solution.js mode=raw}
    ```

    <span id="example-3.1.1-33"></span>
    
    
    
    ```javascript
    function make_account(balance, p) {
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
        function dispatch(m, q) {
            if (p === q) {
                return m === "withdraw"
                       ? withdraw
                       : m === "deposit"
                       ? deposit
                       : "Unknown request: make_account";
            } else {
                return q => "Incorrect Password";
            }
        }
        return dispatch;
    }
    
    const a = make_account(100, "eva");
    a("withdraw", "eva")(50); //withdraws 50
    a("withdraw", "ben")(40); //incorrect password
    ```

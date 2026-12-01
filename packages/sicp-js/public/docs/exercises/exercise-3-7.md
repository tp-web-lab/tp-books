---
math: latexmath
---

Title
: Exercise 3.7

Prompt
:
    Consider the bank account objects created by <code>make_account</code>, with the password modification described in exercise <a href="../3.1.1.md#ex-3.3">3.3</a>. Suppose that our banking system requires the ability to make joint accounts. Define a function<code>make_joint</code> that accomplishes this. The function <code>make_joint</code> should take three arguments. The first is a password-protected account. The second argument must match the password with which the account was defined in order for the <code>make_joint</code> operation to proceed. The third argument is a new password. The function <code>make_joint</code> is to create an additional access to the original account using the new password. For example, if <code>peter_acc</code> is a bank account with password <code>&quot;open sesame&quot;</code>, then 
    
    <span id="example-3.1.3-25"></span>
    
    
    
    ```javascript
    const paul_acc = make_joint(peter_acc, "open sesame", "rosebud");
    ```
    
     will allow one to make transactions on <code>peter_acc</code> using the name <code>paul_acc</code> and the password <code>&quot;rosebud&quot;</code>. You may wish to modify your solution to exercise <a href="../3.1.1.md#ex-3.3">3.3</a> to accommodate this new feature.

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
: `exercise-3-7.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-3-7.solution.js mode=raw}
    ```

    <span id="example-3.1.3-26"></span>
    
    
    
    ```javascript
    function make_joint(linked_acc, linked_pw, joint_pw) {
        return (message, input_pw) => {
            
            // Check authentication for joint account
            if (input_pw !== joint_pw) {
                return x => "Wrong joint account password";
            } else {
                const access_linked = linked_acc(message, linked_pw);
                
                // Check authentication for linked account
                if (access_linked(0) === "Incorrect Password") {
                    // access_linked(0) does deposit / withdrawal of 0
                    // to test for "Incorrect Password" message. 
                    return x => "Wrong linked account password";
                } else {
                    // All authentication passed, return accessed
    	        // account to user
                    return access_linked;
                }
            }
        };
    }
    ```

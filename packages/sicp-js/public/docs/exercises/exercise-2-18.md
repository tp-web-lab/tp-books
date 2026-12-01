---
math: latexmath
---

Title
: Exercise 2.18

Prompt
:
    Define a function<code>reverse</code> that takes a list as argument and returns a list of the same elements in reverse order: 
    
    <span id="example-2.2.1-21"></span>
    
    
    
    ```javascript
    reverse(list(1, 4, 9, 16, 25));
    ```
    
    
    
    ```text
    list(25, 16, 9, 4, 1)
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
: `exercise-2-18.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-18.solution.js mode=raw}
    ```

    Naive reverse (what is the run time?): 
    
    <span id="example-2.2.1-22"></span>
    
    
    
    ```javascript
    function reverse(items) {
        return is_null(items)
               ? null
               : append(reverse(tail(items)),
    	            pair(head(items), null));
    }
    ```
    
     A better version: 
    
    <span id="example-2.2.1-23"></span>
    
    
    
    ```javascript
    function reverse(items) {
        function reverse_iter(items, result) {
            return is_null(items)
                   ? result
                   : reverse_iter(tail(items),
    	                      pair(head(items), result));
        }
        return reverse_iter(items, null);
    }
    ```

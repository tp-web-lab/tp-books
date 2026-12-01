---
math: latexmath
---

Title
: Exercise 3.6

Prompt
:
    It is useful to be able to reset a random-number generator to produce a sequence starting from a given value. Design a new <code>rand</code>function that is called with an argument that is either the string <code>&quot;generate&quot;</code> or the string <code>&quot;reset&quot;</code> and behaves as follows: <code>rand(&quot;generate&quot;)</code> produces a new random number; <code>rand(&quot;reset&quot;)(</code><code>new-value</code><code>)</code> resets the internal state variable to the designated <code>new-value</code>. Thus, by resetting the state, one can generate repeatable sequences. These are very handy to have when testing and debugging programs that use random numbers.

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
: `exercise-3-6.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-3-6.solution.js mode=raw}
    ```

    <span id="example-3.1.2-6"></span>
    
    
    
    ```javascript
    let state = 2;
    
    function rand(symbol) {
        if (symbol === "reset") {
            return new_state => {
                       state = new_state;
                   };
        } else {
            // symbol is "generate"
            state = (state * 1010) % 1101;
            return state;
        } 
    }
    ```

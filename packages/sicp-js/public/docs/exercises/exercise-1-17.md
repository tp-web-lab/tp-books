---
math: latexmath
---

Title
: Exercise 1.17

Prompt
:
    The exponentiation algorithms in this section are based on performing exponentiation by means of repeated multiplication. In a similar way, one can perform integer multiplication by means of repeated addition. The following multiplication function (in which it is assumed that our language can only add, not multiply) is analogous to the <code>expt</code>function:
    
    <span id="example-1.2.4-6"></span>
    
    
    
    ```javascript
    function times(a, b) {
        return b === 0
               ? 0
               : a + times(a, b - 1);
    }
    ```
    
     This algorithm takes a number of steps that is linear in <code>b</code>. Now suppose we include, together with addition, the functions<code>double</code>, which doubles an integer, and <code>halve</code>, which divides an (even) integer by 2. Using these, design a multiplication function analogous to <code>fast_expt</code> that uses a logarithmic number of steps.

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
: `exercise-1-17.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-17.solution.js mode=raw}
    ```

    <span id="example-1.2.4-7"></span>
    
    
    
    ```javascript
    function double(x) {
        return x + x;
    }
    
    function halve(x) {
        return x / 2;
    }
    
    function fast_times(a, b) { 
        return b === 1
               ? a
               : a === 0 || b === 0
               ? 0
               : is_even(b)
               ? double(fast_times(a, halve(b)))
               : a + fast_times(a, b - 1);
    }
    ```

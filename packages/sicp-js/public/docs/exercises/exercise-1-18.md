---
math: latexmath
---

Title
: Exercise 1.18

Prompt
:
    Using the results of exercises <a href="../1.2.4.md#ex-1.16">1.16</a> and <a href="../1.2.4.md#ex-1.17">1.17</a>, devise a function that generates an iterative process for multiplying two integers in terms of adding, doubling, and halving and uses a logarithmic number of steps.<tp-ref href="^note-1.2.4-4"></tp-ref>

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
: `exercise-1-18.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-18.solution.js mode=raw}
    ```

    <span id="example-1.2.4-8"></span>
    
    
    
    ```javascript
    function double(x) {
        return x + x;
    }
    
    function half(x) {
        return x / 2;
    }
    
    function fast_times_iter(total, a, b) {
        return b === 1
               ? total + a
               : a === 0 || b===0
               ? 0
               : is_even(b)
               ? fast_times_iter(total, double(a), half(b))
               : fast_times_iter(total + a, a, b - 1);
    }
    
    function times(a, b) {
      return fast_times_iter(0, a, b);
    }
    ```

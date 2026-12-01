---
math: latexmath
---

Title
: Exercise 1.3

Prompt
:
    Declare a function that takes three numbers as arguments and returns the sum of the squares of the two larger numbers.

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
: `exercise-1-3.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-3.solution.js mode=raw}
    ```

    <span id="example-1.1.6-20"></span>
    
    
    
    ```javascript
    function f(x, y, z) {
       return square(x) + square(y) + square(z) -
              // subtract the square of the smallest
              square(x > y ? (y > z ? z : y) : (x > z ? z : x));
    }
    ```

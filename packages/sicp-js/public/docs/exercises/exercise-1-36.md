---
math: latexmath
---

Title
: Exercise 1.36

Prompt
:
    Modify <code>fixed_point</code> so that it prints the sequence of approximations it generates, using the primitive function <code>display</code> shown in exercise <a href="../1.2.6.md#ex-1.22">1.22</a>. Then find a solution to <tp-math value="x^x = 1000"></tp-math> by finding a fixed point of <tp-math value="x \mapsto \log(1000)/\log(x)"></tp-math>. (Use the primitive function <code>math_log</code>, which computes natural logarithms.) Compare the number of steps this takes with and without average damping. (Note that you cannot start <code>fixed_point</code> with a guess of 1, as this would cause division by <tp-math value="\log(1)=0"></tp-math>.)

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
: `exercise-1-36.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-36.solution.js mode=raw}
    ```

    We modify the function <code>fixed_point</code> as follows: 
    
    <span id="example-1.3.3-12"></span>
    
    
    
    ```javascript
    const tolerance = 0.00001;
    function fixed_point(f, first_guess) {
        function close_enough(x, y) {
            return abs(x - y) < tolerance;
        }
        function try_with(guess) {
            display(guess);
            const next = f(guess);
            return close_enough(guess, next)
                   ? next
                   : try_with(next);
        }
        return try_with(first_guess);
    }
    ```
    
     Here is a version with average dampening built-in: 
    
    <span id="example-1.3.3-13"></span>
    
    
    
    ```javascript
    function fixed_point_with_average_dampening(f, first_guess) {
        function close_enough(x, y) {
            return abs(x - y) < tolerance;
        }
        function try_with(guess) {
            display(guess);
            const next = (guess + f(guess)) / 2;
            return close_enough(guess, next)
                   ? next
                   : try_with(next);
        }
        return try_with(first_guess);
    }
    ```

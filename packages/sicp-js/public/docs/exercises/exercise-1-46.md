---
math: latexmath
---

Title
: Exercise 1.46

Prompt
:
    Several of the numerical methods described in this chapter are instances of an extremely general computational strategy known as <em>iterative improvement</em>. Iterative improvement says that, to compute something, we start with an initial guess for the answer, test if the guess is good enough, and otherwise improve the guess and continue the process using the improved guess as the new guess. Write a function<code>iterative_improve</code> that takes two functions as arguments: a method for telling whether a guess is good enough and a method for improving a guess. The function <code>iterative_improve</code> should return as its value a function that takes a guess as argument and keeps improving the guess until it is good enough. Rewrite the <code>sqrt</code>function of section <a href="../1.1.7.md">1.1.7</a> and the <code>fixed_point</code>function of section <a href="../1.3.3.md">1.3.3</a> in terms of <code>iterative_improve</code>.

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
: `exercise-1-46.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-46.solution.js mode=raw}
    ```

    <span id="example-1.3.4-23"></span>
    
    
    
    ```javascript
    function iterative_improve(is_good_enough, improve) {
        function iterate(guess) {
            return is_good_enough(guess)
                   ? guess
                   : iterate(improve(guess));
        }
        return iterate;
    }
    ```

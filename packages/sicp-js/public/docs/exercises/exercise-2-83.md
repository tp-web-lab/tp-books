---
math: latexmath
---

Title
: Exercise 2.83

Prompt
:
    Suppose you are designing a generic arithmetic system for dealing with the tower of types shown in figure <a href="../2.5.2.md#fig-2.25">2.25</a>: integer, rational, real, complex. For each type (except complex), design a function that raises objects of that type one level in the tower. Show how to install a generic <code>raise</code> operation that will work for each type (except complex).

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
: `exercise-2-83.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-83.solution.js mode=raw}
    ```

    <span id="example-2.5.2-9"></span>
    
    
    
    ```javascript
    function raise(x) {
        return apply_generic("raise", list(x));
    }
    
    // add to Javascript-number package
    put("raise", list("javascript_number"),
        x => make_rational(x, 1));
    //// add to rational package
    // put("raise", list("rational"),
    //     x => make_real(div, numer(x), denom(x)));
    // put("raise", list("rational"),
    //     x => make_complex_from_real_imag(x, 0));
    //// add to real package
    // put("raise", list("real"),
    //     x => make_complex_from_real_imag(x, 0));
    ```

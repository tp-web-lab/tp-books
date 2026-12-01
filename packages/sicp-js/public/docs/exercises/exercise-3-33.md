---
math: latexmath
---

Title
: Exercise 3.33

Prompt
:
    Using primitive multiplier, adder, and constant constraints, define a function<code>averager</code> that takes three connectors <code>a</code>, <code>b</code>, and <code>c</code> as inputs and establishes the constraint that the value of <code>c</code> is the average of the values of <code>a</code> and <code>b</code>.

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
: `exercise-3-33.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-3-33.solution.js mode=raw}
    ```

    <span id="example-3.3.5-16"></span>
    
    
    
    ```javascript
    // (a+b)/2 = c is same as a+b = 2*c = s
    function averager(a, b, c){
        const s = make_connector();
        const v = make_connector();
        constant(2, v);
        multiplier(v, c, s);
        adder(a, b, s);
    }
    ```

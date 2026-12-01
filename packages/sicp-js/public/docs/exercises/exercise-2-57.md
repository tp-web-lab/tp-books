---
math: latexmath
---

Title
: Exercise 2.57

Prompt
:
    Extend the differentiation program to handle sums and products of arbitrary numbers of (two or more) terms. Then the last example above could be expressed as 
    
    <span id="example-2.3.2-21"></span>
    
    
    
    ```javascript
    deriv(list("*", "x", "y", list("+", "x", 3)), "x");
    ```
    
     Try to do this by changing only the representation for sums and products, without changing the <code>deriv</code>function at all. For example, the <code>addend</code> of a sum would be the first term, and the <code>augend</code> would be the sum of the rest of the terms.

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
: `exercise-2-57.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-57.solution.js mode=raw}
    ```

    <span id="example-2.3.2-22"></span>
    
    
    
    ```javascript
    function augend(s) {
        return accumulate(make_sum, 0, tail(tail(s)));
    }
    function multiplicand(s) {
        return accumulate(make_product, 1, tail(tail(s)));
    }
    ```

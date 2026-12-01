---
math: latexmath
---

Title
: Exercise 1.32

Prompt
:
    <ol><li> Show that <code>sum</code> and <code>product</code> (exercise <a href="../1.3.1.md#ex-1.31">1.31</a>) are both special cases of a still more general notion called <code>accumulate</code> that combines a collection of terms, using some general accumulation function: 
    
    <span id="example-1.3.1-18"></span>
    
    
    
    ```javascript
    accumulate(combiner, null_value, term, a, next, b);
    ```
    
     The function <code>accumulate</code> takes as arguments the same term and range specifications as <code>sum</code> and <code>product</code>, together with a <code>combiner</code>function (of two arguments) that specifies how the current term is to be combined with the accumulation of the preceding terms and a <code>null_value</code> that specifies what base value to use when the terms run out. Write <code>accumulate</code> and show how <code>sum</code> and <code>product</code> can both be declared as simple calls to <code>accumulate</code>. </li><li> If your <code>accumulate</code>function generates a recursive process, write one that generates an iterative process. If it generates an iterative process, write one that generates a recursive process. </li></ol>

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
: `exercise-1-32.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-32.solution.js mode=raw}
    ```

    <span id="example-1.3.1-19"></span>
    
    
    
    ```javascript
    //recursive process
    function accumulate_r(combiner, null_value, term, a, next, b) {
        return a > b
               ? null_value
               : combiner(term(a), 
                          accumulate_r(combiner, 
                                       null_value, 
                                       term, next(a), next, b));
    }
    function sum_r(term, a, next, b) {
        function plus(x, y) {
            return x + y;
        }
        return accumulate_r(plus, 0, term, a, next, b);
    }
    function product_r(term, a, next, b) {
        function times(x, y) {
            return x * y;
        }
        return accumulate_r(times, 1, term, a, next, b);
    }
    
    //iterative process
    function accumulate_i(combiner, null_value, term, a, next, b) {
        function iter(a, result) {
            return a > b
                   ? result
                   : iter(next(a), combiner(term(a), result));
        }
        return iter(a, null_value);
    }
    function sum_i(term, a, next, b) {
        function plus(x, y) {
            return x + y;
        }
        return accumulate_i(plus, 0, term, a, next, b);
    }
    function product_i(term, a, next, b) {
        function times(x, y) {
            return x * y;
        }
        return accumulate_i(times, 1, term, a, next, b);
    }
    ```

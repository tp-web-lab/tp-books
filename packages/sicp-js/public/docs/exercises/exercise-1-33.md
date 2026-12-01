---
math: latexmath
---

Title
: Exercise 1.33

Prompt
:
    You can obtain an even more general version of <code>accumulate</code> (exercise <a href="../1.3.1.md#ex-1.32">1.32</a>) by introducing the notion of a <em>filter</em> on the terms to be combined. That is, combine only those terms derived from values in the range that satisfy a specified condition. The resulting <code>filtered_accumulate</code> abstraction takes the same arguments as accumulate, together with an additional predicate of one argument that specifies the filter. Write <code>filtered_accumulate</code> as a function. Show how to express the following using <code>filtered_accumulate</code>: 
    
    <ol><li> the sum of the squares of the prime numbers in the interval <tp-math value="a"></tp-math> to <tp-math value="b"></tp-math> (assuming that you have an <code>is_prime</code> predicate already written) </li><li> the product of all the positive integers less than <tp-math value="n"></tp-math> that are relatively prime to <tp-math value="n"></tp-math> (i.e., all positive integers <tp-math value="i &lt; n"></tp-math> such that <tp-math value="\textrm{GCD}(i,n)=1"></tp-math>). </li></ol>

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
: `exercise-1-33.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-33.solution.js mode=raw}
    ```

    <span id="example-1.3.1-20"></span>
    
    
    
    ```javascript
    function filtered_accumulate(combiner, null_value,
                                 term, a, next, b, filter) {
        return a > b
               ? null_value
               : filter(a)
                 ? combiner(term(a), 
                       filtered_accumulate(combiner, null_value, 
                                           term, next(a), next, 
                                           b, filter))
                 : filtered_accumulate(combiner, null_value, 
                                       term, next(a), next, 
                                       b, filter);
    }
    ```

---
math: latexmath
---

Title
: Exercise 1.33

Prompt
:
    You can obtain an even more general version of <code>accumulate</code> (exercise <a href="../1.3.1.md#ex-1.32">1.32</a>) by introducing the notion of a <em>filter</em> on the terms to be combined. That is, combine only those terms derived from values in the range that satisfy a specified condition. The resulting <code>filtered_accumulate</code> abstraction takes the same arguments as accumulate, together with an additional predicate of one argument that specifies the filter. Write <code>filtered_accumulate</code> as a function. Show how to express the following using <code>filtered_accumulate</code>: 
    
    <ol><li> the sum of the squares of the prime numbers in the interval <tp-math value="a"></tp-math> to <tp-math value="b"></tp-math> (assuming that you have an <code>is_prime</code> predicate already written) </li><li> the product of all the positive integers less than <tp-math value="n"></tp-math> that are relatively prime to <tp-math value="n"></tp-math> (i.e., all positive integers <tp-math value="i &lt; n"></tp-math> such that <tp-math value="\textrm{GCD}(i,n)=1"></tp-math>). </li></ol>
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return prime_squares_sum(4, 10)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-33.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-1-33.solution.py mode=raw}
    ```

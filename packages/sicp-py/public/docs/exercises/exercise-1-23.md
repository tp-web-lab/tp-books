---
math: latexmath
---

Title
: Exercise 1.23

Prompt
:
    The <code>smallest_divisor</code>function shown at the start of this section does lots of needless testing: After it checks to see if the number is divisible by 2 there is no point in checking to see if it is divisible by any larger even numbers. This suggests that the values used for <code>test_divisor</code> should not be 2, 3, 4, 5, 6, … but rather 2, 3, 5, 7, 9, …. To implement this change, define a function<code>next_int</code> that returns 3 if its input is equal to 2 and otherwise returns its input plus 2. Modify the <code>smallest_divisor</code>function to use <code>next_int(test_divisor)</code> instead of <code>test_divisor + 1</code>. With <code>timed_prime_test</code> incorporating this modified version of <code>smallest_divisor</code>, run the test for each of the 12 primes found in exercise <a href="../1.2.6.md#ex-1.22">1.22</a>. Since this modification halves the number of test steps, you should expect it to run about twice as fast. Is this expectation confirmed? If not, what is the observed ratio of the speeds of the two algorithms, and how do you explain the fact that it is different from 2?
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        from time import perf_counter
        get_time = lambda: perf_counter() * 1000
        return timed_prime_test(43)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-23.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-1-23.solution.py mode=raw}
    ```

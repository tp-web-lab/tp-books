---
math: latexmath
---

Title
: Exercise 1.24

Prompt
:
    Modify the <code>timed_prime_test</code>function of exercise <a href="../1.2.6.md#ex-1.22">1.22</a> to use <code>fast_is_prime</code> (the Fermat method), and test each of the 12 primes you found in that exercise. Since the Fermat test has <tp-math value="\Theta(\log n)"></tp-math> growth, how would you expect the time to test primes near 1,000,000 to compare with the time needed to test primes near 1000? Do your data bear this out? Can you explain any discrepancy you find?
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    import math as _math
    import random as _random
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        from time import perf_counter
        get_time = lambda: perf_counter() * 1000
        return timed_prime_test(10007)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-24.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-1-24.solution.py mode=raw}
    ```

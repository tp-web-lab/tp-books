---
math: latexmath
---

Title
: Exercise 1.17

Prompt
:
    The exponentiation algorithms in this section are based on performing exponentiation by means of repeated multiplication. In a similar way, one can perform integer multiplication by means of repeated addition. The following multiplication function (in which it is assumed that our language can only add, not multiply) is analogous to the <code>expt</code>function:
    
    ```python
    def times(a, b):
        return 0 if b == 0 else a + times(a, b - 1)
    ```
    
     This algorithm takes a number of steps that is linear in <code>b</code>. Now suppose we include, together with addition, the functions<code>double</code>, which doubles an integer, and <code>halve</code>, which divides an (even) integer by 2. Using these, design a multiplication function analogous to <code>fast_expt</code> that uses a logarithmic number of steps.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return fast_times(3, 4)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-17.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-1-17.solution.py mode=raw}
    ```

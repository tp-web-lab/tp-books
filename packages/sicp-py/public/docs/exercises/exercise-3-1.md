---
math: latexmath
---

Title
: Exercise 3.1

Prompt
:
    An <em>accumulator</em> is a function that is called repeatedly with a single numeric argument and accumulates its arguments into a sum. Each time it is called, it returns the currently accumulated sum. Write a function<code>make_accumulator</code> that generates accumulators, each maintaining an independent sum. The input to <code>make_accumulator</code> should specify the initial value of the sum; for example 
    
    ```python
    a = make_accumulator(5)
    ```
    
    
    
    ```python
    print(a(10))
    ```
    
    
    
    ```text
    15
    ```
    
    
    
    ```python
    print(a(10))
    ```
    
    
    
    ```text
    25
    ```
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        a = make_accumulator(5)
        a(10)
        return a(10)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-1.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-3-1.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 2.57

Prompt
:
    Extend the differentiation program to handle sums and products of arbitrary numbers of (two or more) terms. Then the last example above could be expressed as 
    
    ```python
    deriv(llist('*', 'x', 'y', llist('+', 'x', 3)), 'x')
    ```
    
     Try to do this by changing only the representation for sums and products, without changing the <code>deriv</code>function at all. For example, the <code>addend</code> of a sum would be the first term, and the <code>augend</code> would be the sum of the rest of the terms.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Definitions used below.
    def pair(a, b):
        return [a, b]
    
    def llist(*args):
        result = None
        for x in reversed(args):
            result = pair(x, result)
        return result
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return deriv(llist('*', 'x', 'y', llist('+', 'x', 3)), 'x')
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-57.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-57.solution.py mode=raw}
    ```

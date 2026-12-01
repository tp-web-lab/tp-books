---
math: latexmath
---

Title
: Exercise 2.32

Prompt
:
    We can represent a set as a linked list of distinct elements, and we can represent the set of all subsets of the set as a linked list of linked lists. For example, if the set is <code>llist(1, 2, 3)</code>, then the set of all subsets is 
    
    ```python
    llist(None, llist(3), llist(2), llist(2, 3),
         llist(1), llist(1, 3), llist(1, 2),	  
         llist(1, 2, 3))
    ```
    
     Complete the following definition of a function that generates the set of subsets of a set and give a clear explanation of why it works: 
    
    ```python
    def subsets(s):
        if is_none(s):
            return llist(None)
        else:
            rest = subsets(tail(s))
            return append(rest, map(..., rest))
    ```
    
    Replace each `...` placeholder with the missing code.
    
    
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
        return subsets(llist(1, 2, 3))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-32.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-32.solution.py mode=raw}
    ```

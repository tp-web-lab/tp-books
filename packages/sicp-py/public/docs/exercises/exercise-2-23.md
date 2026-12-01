---
math: latexmath
---

Title
: Exercise 2.23

Prompt
:
    The function<code>for_each</code> is similar to <code>map</code> It takes as arguments a function and a linked list of elements. However, rather than forming a linked list of the results, <code>for_each</code> just applies the function to each of the elements in turn, from left to right. The values returned by applying the function to the elements are not used at all—<code>for_each</code> is used with functions that perform an action, such as printing. For example, 
    
    ```python
    print(for_each(lambda x: print(x), llist(57, 321, 88)))
    ```
    
    
    
    ```text
    57
    321
    88
    ```
    
     The value returned by the call to <code>for_each</code> (not illustrated above) can be something arbitrary, such as true. Give an implementation of <code>for_each</code>.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Definitions used below.
    def head(p):
        return p[0]
    
    def is_none(x):
        return x is None
    
    def tail(p):
        return p[1]
    
    def for_each(fun, xs):
        while not is_none(xs):
            fun(head(xs))
            xs = tail(xs)
        return True
    
    def pair(a, b):
        return [a, b]
    
    def llist(*args):
        result = None
        for x in reversed(args):
            result = pair(x, result)
        return result
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return for_each(lambda x: print(x), llist(57, 321, 88))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-23.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-23.solution.py mode=raw}
    ```

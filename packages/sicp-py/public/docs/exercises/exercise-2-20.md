---
math: latexmath
---

Title
: Exercise 2.20

Prompt
:
    In the presence of higher-order functions, it is not strictly necessary for functions to have multiple parameters; one would suffice. If we have a function such as <code>plus</code> that naturally requires two arguments, we could write a variant of the function to which we pass the arguments one at a time. An application of the variant to the first argument could return a function that we can then apply to the second argument, and so on. This practice—called <em>currying</em> and named after the American mathematician and logician Haskell Brooks Curry—is quite common in programming languages such as Haskell and OCaml. In Python, a curried version of <code>plus</code> looks as follows. 
    
    ```python
    def plus_curried(x):
        return lambda y: x + y
    ```
    
     Write a function <code>brooks</code> that takes a curried function as first argument and as second argument a linked list of arguments to which the curried function is then applied, one by one, in the given order. For example, the following application of <code>brooks</code> should have the same effect as <code>plus_curried(3)(4)</code>: 
    
    ```python
    print(brooks(plus_curried, llist(3, 4)))
    ```
    
    
    
    ```text
    7
    ```
    
     While we are at it, we might as well curry the function <code>brooks</code>! Write a function <code>brooks_curried</code> that can be applied as follows: 
    
    ```python
    print(brooks_curried(llist(plus_curried, 3, 4)))
    ```
    
    
    
    ```text
    7
    ```
    
     With this function <code>brooks_curried</code>, what are the results of evaluating the following two statements? 
    
    ```python
    brooks_curried(llist(brooks_curried,
                         llist(plus_curried, 3, 4)))
    ```
    
    
    
    ```python
    brooks_curried(llist(brooks_curried,
                         llist(brooks_curried,
                               llist(plus_curried, 3, 4))))
    ```
    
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
        return brooks(plus_curried, llist(3, 4))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-20.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-20.solution.py mode=raw}
    ```

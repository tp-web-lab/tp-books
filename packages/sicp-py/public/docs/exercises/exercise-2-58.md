---
math: latexmath
---

Title
: Exercise 2.58

Prompt
:
    Suppose we want to modify the differentiation program so that it works with ordinary mathematical notation, in which <code>&#x27;+&#x27;</code> and <code>&#x27;*&#x27;</code> are infix rather than prefix operators. Since the differentiation program is defined in terms of abstract data, we can modify it to work with different representations of expressions solely by changing the predicates, selectors, and constructors that define the representation of the algebraic expressions on which the differentiator is to operate. 
    
    <ol><li> Show how to do this in order to differentiate algebraic expressions presented in infix form, as in this example: 
    
    ```python
    llist('x', '+', llist(3, '*', llist('x', '+', llist('y', '+', 2))))
    ```
    
     To simplify the task, assume that <code>&#x27;+&#x27;</code> and <code>&#x27;*&#x27;</code> always take two arguments and that expressions are fully parenthesized. </li><li> The problem becomes substantially harder if we allow a notation closer to ordinary infix notation, which omits unnecessary parentheses and assumes that multiplication has higher precedence than addition, as in this example: 
    
    ```python
    llist('x', '+', 3, '*', llist('x', '+', 'y', '+', 2))
    ```
    
     Can you design appropriate predicates, selectors, and constructors for this notation such that our derivative program still works? </li></ol>
    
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
        return deriv(llist('x', '*', 4), 'x')
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-58.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-58.solution.py mode=raw}
    ```

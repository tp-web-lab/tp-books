---
math: latexmath
---

Title
: Exercise 2.73

Prompt
:
    Section <a href="../2.3.2.md">2.3.2</a> described a program that performs symbolic differentiation: 
    
    ```python
    def deriv(exp, variable):
        return (0
                if is_number(exp)
                else (1 if is_same_variable(exp, variable) else 0)
                if is_variable(exp)
                else make_sum(deriv(addend(exp), variable),
                              deriv(augend(exp), variable))
                if is_sum(exp)
                else make_sum(make_product(multiplier(exp),
                                           deriv(multiplicand(exp), variable)),
                              make_product(deriv(multiplier(exp), variable),
                                           multiplicand(exp)))
                if is_product(exp)
                # more rules can be added here
                else error('unknown expression type -- deriv', exp))
    ```
    
    
    
    ```python
    print(deriv(llist('*', llist('*', 'x', 'y'), llist('+', 'x', 4)), 'x'))
    ```
    
    
    
    ```text
    llist('+', llist('*', llist('*', 'x', 'y'), llist('+', 1, 0)),
               llist('*', llist('+', llist('*', 'x', 0), llist('*', 1, 'y')),
                          llist('+', 'x', 4)))
    ```
    
     We can regard this program as performing a dispatch on the type of the expression to be differentiated. In this situation the "type tag" of the datum is the algebraic operator symbol (such as <tp-math value="&quot;+&quot;"></tp-math>) and the operation being performed is <code>deriv</code>. We can transform this program into data-directed style by rewriting the basic derivative function as 
    
    ```python
    def deriv(exp, variable):
        return (0
                if is_number(exp)
                else (1 if is_same_variable(exp, variable) else 0)
                if is_variable(exp)
                else get('deriv', operator(exp))(operands(exp), variable))
    def operator(exp): return head(exp)
    
    def operands(exp): return tail(exp)
    ```
    
    
    
    <ol><li> Explain what was done above. Why can't we assimilate the predicates <code>is_number</code> and <code>is_variable</code> into the data-directed dispatch? </li><li> Write the functions for derivatives of sums and products, and the auxiliary code required to install them in the table used by the program above. </li><li> Choose any additional differentiation rule that you like, such as the one for exponents (exercise <a href="../2.3.2.md#ex-2.56">2.56</a>), and install it in this data-directed system. </li><li> In this simple algebraic manipulator the type of an expression is the algebraic operator that binds it together. Suppose, however, we indexed the functions in the opposite way, so that the dispatch line in <code>deriv</code> looked like 
    
    ```python
    get(operator(exp), 'deriv')(operands(exp), variable)
    ```
    
     What corresponding changes to the derivative system are required? </li></ol>
    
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
        operation_table = make_table()
        get = operation_table('lookup')
        put = operation_table('insert')
        print(install_deriv())
        return deriv(llist('*', llist('*', 'x', 'y'), llist('+', 'x', 3)), 'x')
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-73.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-73.solution.py mode=raw}
    ```

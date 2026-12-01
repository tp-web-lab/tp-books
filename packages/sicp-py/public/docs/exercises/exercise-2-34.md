---
math: latexmath
---

Title
: Exercise 2.34

Prompt
:
    Evaluating a polynomial in <tp-math value="x"></tp-math> at a given value of <tp-math value="x"></tp-math> can be formulated as an accumulation. We evaluate the polynomial <tp-math displaystyle value=" a_{n} x^n +a_{n-1}x^{n-1}+\cdots + a_{1} x+a_{0} "></tp-math> using a well-known algorithm called <em>Horner's rule</em>, which structures the computation as <tp-math displaystyle value=" \left(\cdots (a_{n}  x+a_{n-1})x+\cdots +a_{1}\right) x+a_{0} "></tp-math> In other words, we start with <tp-math value="a_{n}"></tp-math>, multiply by <tp-math value="x"></tp-math>, add <tp-math value="a_{n-1}"></tp-math>, multiply by <tp-math value="x"></tp-math>, and so on, until we reach <tp-math value="a_{0}"></tp-math>.<tp-ref href="^note-2.2.3-3"></tp-ref> Fill in the following template to produce a function that evaluates a polynomial using Horner's rule. Assume that the coefficients of the polynomial are arranged in a sequence, from <tp-math value="a_{0}"></tp-math> through <tp-math value="a_{n}"></tp-math>. 
    
    ```python
    def horner_eval(x, coefficient_sequence):
        return reduce(lambda this_coeff, higher_terms: ...,
                      0,
                      coefficient_sequence)
    ```
    
     For example, to compute <tp-math value="1+3x+5x^3+x^5"></tp-math> at <tp-math value="x=2"></tp-math> you would evaluate 
    
    ```python
    print(horner_eval(2, llist(1, 3, 0, 5, 0, 1)))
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
        return horner_eval(2, llist(1, 3, 0, 5, 0, 1))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-34.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-34.solution.py mode=raw}
    ```

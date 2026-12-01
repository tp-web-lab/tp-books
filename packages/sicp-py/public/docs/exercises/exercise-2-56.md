---
math: latexmath
---

Title
: Exercise 2.56

Prompt
:
    Show how to extend the basic differentiator to handle more kinds of expressions. For instance, implement the differentiation rule <tp-math displaystyle value="
          \begin{array}{lll}
          \dfrac {d(u^{n})}{dx} &amp; = &amp; nu^{n-1}\left( \dfrac{du}{dx}\right)
          \end{array}
          "></tp-math> by adding a new clause to the <code>deriv</code> program and defining appropriate functions<code>is_exp</code>,<code>base</code>, <code>exponent</code>, and <code>make_exp</code>. (You may use the string <code>&#x27;**&#x27;</code> to denote exponentiation.) Build in the rules that anything raised to the power 0 is 1 and anything raised to the power 1 is the thing itself.
    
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
        return deriv(llist('**', 'x', 4), 'x')
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-56.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-56.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 2.6

Prompt
:
    In case representing pairs as functions (exercise <a href="../2.1.3.md#ex-2.4">2.4</a>) wasn't mind-boggling enough, consider that, in a language that can manipulate functions, we can get by without numbers (at least insofar as nonnegative integers are concerned) by implementing 0 and the operation of adding 1 as 
    
    ```python
    zero = lambda f: lambda x: x
    
    def add_1(n):
        return lambda f: lambda x: f(n(f)(x))
    ```
    
     This representation is known as <em>Church numerals</em>, after its inventor, Alonzo Church, the logician who invented the <tp-math value="\lambda"></tp-math> calculus. 
    
    <span id="p6"></span>Define <code>one</code> and <code>two</code> directly (not in terms of <code>zero</code> and <code>add_1</code>). (Hint: Use substitution to evaluate <code>add_1(zero)</code>). Give a direct definition of the addition function <code>plus</code> (not in terms of repeated application of <code>add_1</code>).
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        one = lambda f: lambda x: f(x)
        two = lambda f: lambda x: f(f(x))
        three = plus(one, two)
        return church_to_number(three)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-6.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-6.solution.py mode=raw}
    ```

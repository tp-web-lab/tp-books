---
math: latexmath
---

Title
: Exercise 1.32

Prompt
:
    <ol><li> Show that <code>sum</code> and <code>product</code> (exercise <a href="../1.3.1.md#ex-1.31">1.31</a>) are both special cases of a still more general notion called <code>accumulate</code> that combines a collection of terms, using some general accumulation function: 
    
    ```python
    accumulate(combiner, null_value, term, a, next, b)
    ```
    
     The function <code>accumulate</code> takes as arguments the same term and range specifications as <code>sum</code> and <code>product</code>, together with a <code>combiner</code>function (of two arguments) that specifies how the current term is to be combined with the accumulation of the preceding terms and a <code>null_value</code> that specifies what base value to use when the terms run out. Write <code>accumulate</code> and show how <code>sum</code> and <code>product</code> can both be defined as simple calls to <code>accumulate</code>. </li><li> If your <code>accumulate</code>function generates a recursive process, write one that generates an iterative process. If it generates an iterative process, write one that generates a recursive process. </li></ol>
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return factorial(5)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-32.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-1-32.solution.py mode=raw}
    ```

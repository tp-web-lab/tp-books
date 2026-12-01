---
math: latexmath
---

Title
: Exercise 1.31

Prompt
:
    <ol><li> The <code>sum</code>function is only the simplest of a vast number of similar abstractions that can be captured as higher-order functions.<tp-ref href="^note-1.3.1-3"></tp-ref> Write an analogous function called <code>product</code> that returns the product of the values of a function at points over a given range. Show how to define <code>factorial</code> in terms of <code>product</code>. Also use <code>product</code> to compute approximations to <tp-math value="\pi"></tp-math> using the formula<tp-ref href="^note-1.3.1-4"></tp-ref><tp-math displaystyle value="
    	  \begin{array}{lll}
    	  \dfrac{\pi}{4} &amp; = &amp; \dfrac{2 \cdot 4\cdot 4\cdot 6\cdot 6\cdot 8\cdots}{3\cdot
              3\cdot 5\cdot 5\cdot 7\cdot 7\cdots}
    	  \end{array}
    	  "></tp-math></li><li> If your <code>product</code>function generates a recursive process, write one that generates an iterative process. If it generates an iterative process, write one that generates a recursive process. </li></ol>
    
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
: `exercise-1-31.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-1-31.solution.py mode=raw}
    ```

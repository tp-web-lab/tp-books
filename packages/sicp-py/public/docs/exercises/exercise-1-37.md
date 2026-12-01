---
math: latexmath
---

Title
: Exercise 1.37

Prompt
:
    An infinite <em>continued fraction</em> is an expression of the form <tp-math displaystyle value="
          \begin{array}{lll}
          f &amp; = &amp; {\dfrac{N_1}{D_1+
          \dfrac{N_2}{D_2+
          \dfrac{N_3}{D_3+\cdots }}}}
          \end{array}
          "></tp-math> As an example, one can show that the infinite continued fraction expansion with the <tp-math value="N_i"></tp-math> and the <tp-math value="D_i"></tp-math> all equal to 1 produces <tp-math value="1/\phi"></tp-math>, where <tp-math value="\phi"></tp-math> is the golden ratio (described in section <a href="../1.2.2.md">1.2.2</a>). One way to approximate an infinite continued fraction is to truncate the expansion after a given number of terms. Such a truncation—a so-called <em><tp-math value="k"></tp-math>-term finite continued fraction</em>—has the form <tp-math displaystyle value="
          {\dfrac{N_1}{D_1 +
          \dfrac{N_2}{\ddots +
          \dfrac{N_K}{D_K}}}}
          "></tp-math>
    
    <ol><li> Suppose that <code>n</code> and <code>d</code> are functions of one argument (the term index <tp-math value="i"></tp-math>) that return the <tp-math value="N_i"></tp-math> and <tp-math value="D_i"></tp-math> of the terms of the continued fraction. Define a function<code>cont_frac</code> such that evaluating <code>cont_frac(n, d, k)</code> computes the value of the <tp-math value="k"></tp-math>-term finite continued fraction. Check your function by approximating <tp-math value="1/\phi"></tp-math> using 
    
    ```python
    print(cont_frac(lambda i: 1, lambda i: 1, k))
    ```
    
     for successive values of <code>k</code>. How large must you make <code>k</code> in order to get an approximation that is accurate to 4 decimal places? </li><li> If your <code>cont_frac</code>function generates a recursive process, write one that generates an iterative process. If it generates an iterative process, write one that generates a recursive process. </li></ol>
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return cont_frac(lambda i: 1, lambda i: 1, 20)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-37.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-1-37.solution.py mode=raw}
    ```

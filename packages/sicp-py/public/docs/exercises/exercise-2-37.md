---
math: latexmath
---

Title
: Exercise 2.37

Prompt
:
    Suppose we represent vectors <tp-math value="v=(v_{i})"></tp-math> as sequences of numbers, and matrices <tp-math value="m=(m_{ij})"></tp-math> as sequences of vectors (the rows of the matrix). For example, the matrix <tp-math displaystyle value=" \left[ 
          \begin{array}{llll}
          1 &amp; 2 &amp; 3 &amp; 4\\
          4 &amp; 5 &amp; 6 &amp; 6\\
          6 &amp; 7 &amp; 8 &amp; 9\\
          \end{array}
          \right] "></tp-math> is represented as the following sequence: 
    
    ```python
    llist(llist(1, 2, 3, 4),
          llist(4, 5, 6, 6),
          llist(6, 7, 8, 9))
    ```
    
     With this representation, we can use sequence operations to concisely express the basic matrix and vector operations. These operations (which are described in any book on matrix algebra) are the following: 
    
    <table><tr><td><code>dot_product(v, w)</code></td><td> returns the sum <tp-math value="\sum_{i}v_{i} w_{i}"></tp-math>; </td></tr><tr><td><code>matrix_times_vector(m, v)</code></td><td> returns the vector <tp-math value="t"></tp-math>, where <tp-math value="t_{i} =\sum_{j}m_{ij}v_{j}"></tp-math>; </td></tr><tr><td><code>matrix_times_matrix(m, n)</code></td><td> returns the matrix <tp-math value="p"></tp-math>, where <tp-math value="p_{ij}=\sum_{k} m_{ik}n_{kj}"></tp-math>; </td></tr><tr><td><code>transpose(m)</code></td><td> returns the matrix <tp-math value="n"></tp-math>, where <tp-math value="n_{ij}=m_{ji}"></tp-math>. </td></tr></table>
    
     We can define the dot product as<tp-ref href="^note-2.2.3-4"></tp-ref>
    
    ```python
    def dot_product(v, w):
        return reduce(plus, 0, reduce_n(times, 1, llist(v, w)))
    ```
    
     Fill in the missing expressions in the following functions for computing the other matrix operations. (The function<code>reduce_n</code> is defined in exercise <a href="../2.2.3.md#ex-2.36">2.36</a>.) 
    
    ```python
    def matrix_times_vector(m, v):
        return map(..., m)
    def transpose(mat):
        return reduce_n(..., ..., mat)
    def matrix_times_matrix(m, n):
        cols = transpose(n)
        return map(..., m)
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
        v = llist(10, 20, 30)
        m1 = llist(llist(1, 2, 3), llist(3, 5, 1), llist(1, 1, 1))
        m2 = llist(llist(1, 2, 3), llist(4, 5, 6), llist(7, 8, 9))
        return matrix_times_vector(m1, v)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-37.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-37.solution.py mode=raw}
    ```

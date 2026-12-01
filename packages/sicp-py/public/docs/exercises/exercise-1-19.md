---
math: latexmath
---

Title
: Exercise 1.19

Prompt
:
    There is a clever algorithm for computing the Fibonacci numbers in a logarithmic number of steps. Recall the transformation of the state variables <tp-math value="a"></tp-math> and <tp-math value="b"></tp-math> in the <code>fib_iter</code> process of section <a href="../1.2.2.md">1.2.2</a>: <tp-math value="a\leftarrow a+b"></tp-math> and <tp-math value="b\leftarrow a"></tp-math>. Call this transformation <tp-math value="T"></tp-math>, and observe that applying <tp-math value="T"></tp-math> over and over again <tp-math value="n"></tp-math> times, starting with 1 and 0, produces the pair <tp-math value="\textrm{Fib}(n+1)"></tp-math> and <tp-math value="\textrm{Fib}(n)"></tp-math>. In other words, the Fibonacci numbers are produced by applying <tp-math value="T^n"></tp-math>, the <tp-math value="n"></tp-math>th power of the transformation <tp-math value="T"></tp-math>, starting with the pair <tp-math value="(1,0)"></tp-math>. Now consider <tp-math value="T"></tp-math> to be the special case of <tp-math value="p=0"></tp-math> and <tp-math value="q=1"></tp-math> in a family of transformations <tp-math value="T_{pq}"></tp-math>, where <tp-math value="T_{pq}"></tp-math> transforms the pair <tp-math value="(a,b)"></tp-math> according to <tp-math value="a\leftarrow bq+aq+ap"></tp-math> and <tp-math value="b\leftarrow bp+aq"></tp-math>. Show that if we apply such a transformation <tp-math value="T_{pq}"></tp-math> twice, the effect is the same as using a single transformation <tp-math value="T_{p&#x27;q&#x27;}"></tp-math> of the same form, and compute <tp-math value="p&#x27;"></tp-math> and <tp-math value="q&#x27;"></tp-math> in terms of <tp-math value="p"></tp-math> and <tp-math value="q"></tp-math>. This gives us an explicit way to square these transformations, and thus we can compute <tp-math value="T^n"></tp-math> using successive squaring, as in the <code>fast_expt</code>function. Put this all together to complete the following function, which runs in a logarithmic number of steps:<tp-ref href="^note-1.2.4-5"></tp-ref>
    
    ```python
    def fib(n):
        return fib_iter(1, 0, 0, 1, n)
    
    def fib_iter(a, b, p, q, count):
        return (b
                if count == 0
                else fib_iter(a,
                              b,
                              ...,           # compute p'
                              ...,           # compute q'
                              count // 2)
                if is_even(count)
                else fib_iter(b * q + a * q + a * p,
                              b * p + a * q,
                              p,
                              q,
                              count - 1))
    ```
    
    Replace each `...` placeholder with the missing code.
    
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return fib(5)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-19.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-1-19.solution.py mode=raw}
    ```

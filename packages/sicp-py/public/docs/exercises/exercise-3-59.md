---
math: latexmath
---

Title
: Exercise 3.59

Prompt
:
    In section <a href="../2.5.3.md">2.5.3</a> we saw how to implement a polynomial arithmetic system representing polynomials as linked lists of terms. In a similar way, we can work with <em>power series</em>, such as <tp-math displaystyle value="
        \begin{array}{rll}
        e^{x} &amp;=&amp;
        1+x+\dfrac{x^{2}}{2}+\dfrac{x^{3}}{3\cdot2}
                           +\dfrac{x^{4}}{4\cdot 3\cdot 2}+\cdots, \\[9pt]
        \cos x &amp;=&amp; 1-\dfrac{x^{2}}{2}+\dfrac{x^{4}}{4\cdot 3\cdot 2}-\cdots, \\[9pt]
        \sin x &amp;=&amp; x-\dfrac{x^{3}}{3\cdot 2}
                              +\dfrac{x^{5}}{5\cdot 4\cdot 3\cdot 2}- \cdots,
        \end{array}
        "></tp-math> represented as infinite streams. We will represent the series <tp-math value="a_0 + a_1 x + a_2 x^2 + a_3 x^3 + \cdots"></tp-math> as the stream whose elements are the coefficients <tp-math value="a_0, a_1, a_2, a_3,"></tp-math>…. 
    
    <ol><li> The integral of the series <tp-math value="a_0 + a_1 x + a_2 x^2 + a_3 x^3 + \cdots"></tp-math> is the series <tp-math displaystyle value="
    	\begin{array}{l}
             c + a_0 x + \frac{1}{2}a_1 x^2 + \frac{1}{3}a_2 x^3 + \frac{1}{4}a_3
             x^4 + \cdots
    	 \end{array}
    	 "></tp-math> where <tp-math value="c"></tp-math> is any constant. Define a function<code>integrate_series</code> that takes as input a stream <tp-math value="a_0, a_1, a_2,\ldots"></tp-math> representing a power series and returns the stream <tp-math value="a_0, \frac{1}{2}a_1, \frac{1}{3}a_2,\ldots"></tp-math> of coefficients of the nonconstant terms of the integral of the series. (Since the result has no constant term, it doesn't represent a power series; when we use <code>integrate_series</code>, we will use <code>pair</code> to adjoin the appropriate constant to the beginning of the stream.) </li><li> The function <tp-math value="x\mapsto e^x"></tp-math> is its own derivative. This implies that <tp-math value="e^x"></tp-math> and the integral of <tp-math value="e^x"></tp-math> are the same series, except for the constant term, which is <tp-math value="e^0 = 1"></tp-math>. Accordingly, we can generate the series for <tp-math value="e^x"></tp-math> as 
    
    ```python
    exp_series = pair(1, lambda: integrate_series(exp_series))
    ```
    
     Show how to generate the series for sine and cosine, starting from the facts that the derivative of sine is cosine and the derivative of cosine is the negative of sine: 
    
    ```python
    cosine_series = pair(1, ...)
    sine_series = pair(0, ...)
    ```
    
    </li></ol>
    
    Replace each `...` placeholder with the missing code.
    
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Definitions used below.
    def pair(a, b):
        return [a, b]
    
    def head(p):
        return p[0]
    
    def is_none(x):
        return x is None
    
    def error(*args):
        """Abort with the given message (Source Academy ``error``)."""
        raise Exception('Error: ' + ' '.join((str(a) for a in args)))
    
    def is_function(x):
        return callable(x)
    
    def is_pair(x):
        return isinstance(x, list) and len(x) == 2
    
    def tail(p):
        return p[1]
    
    def stream_tail(xs):
        if is_pair(xs):
            the_tail = tail(xs)
            if is_function(the_tail):
                return the_tail()
            else:
                error('stream_tail(xs) expects a function as the tail of the argument pair xs, but encountered', the_tail)
        else:
            error('stream_tail(xs) expects a pair as argument xs, but encountered', xs)
    
    def stream_map(f, s):
        return None if is_none(s) else pair(f(head(s)), lambda: stream_map(f, stream_tail(s)))
    
    def stream_ref(s, n):
        if n < 0:
            error('stream_ref: index out of bounds')
        while n > 0:
            s = stream_tail(s)
            n -= 1
        return head(s)
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        cos_series = pair(1, lambda: integrate_series(pair(0, lambda: stream_map(lambda x: -x, integrate_series(cos_series)))))
        sin_series = pair(0, lambda: integrate_series(pair(1, lambda: integrate_series(stream_map(lambda x: -x, sin_series)))))
        return [[stream_ref(cos_series, i) for i in range(6)], [stream_ref(sin_series, i) for i in range(6)]]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-59.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-59.solution.py mode=raw}
    ```

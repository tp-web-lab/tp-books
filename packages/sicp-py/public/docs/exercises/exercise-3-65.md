---
math: latexmath
---

Title
: Exercise 3.65

Prompt
:
    Use the series <tp-math displaystyle value="
          \begin{array}{lll}
          \ln 2 &amp;=&amp; 1-\dfrac{1}{2}+\dfrac{1}{3}-\dfrac{1}{4}+\cdots
          \end{array}
          "></tp-math> to compute three sequences of approximations to the natural logarithm of 2, in the same way we did above for <tp-math value="\pi"></tp-math>. How rapidly do these sequences converge?
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Definitions used below.
    def head(p):
        return p[0]
    
    def is_none(x):
        return x is None
    
    def pair(a, b):
        return [a, b]
    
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
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        terms = stream_map(lambda n: (1 if n % 2 else -1) / n, integers_starting_from(1))
        sums = partial_sums(terms)
        return [take(sums, 6), take(euler_transform(sums), 6), take(accelerated_sequence(euler_transform, sums), 6)]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-65.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-65.solution.py mode=raw}
    ```

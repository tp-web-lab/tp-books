---
math: latexmath
---

Title
: Exercise 3.77

Prompt
:
    The <code>integral</code>function used above was analogous to the "implicit" definition of the infinite stream of integers in section <a href="../3.5.2.md">3.5.2</a>. Alternatively, we can give a definition of <code>integral</code> that is more like <code>integers_starting_from</code> (also in section <a href="../3.5.2.md">3.5.2</a>): 
    
    ```python
    def integral(integrand, initial_value, dt):
        return pair(initial_value,
                    lambda: None if is_none(integrand)
                            else integral(stream_tail(integrand),
                                          dt * head(integrand) + initial_value,
                                          dt))
    ```
    
     When used in systems with loops, this function has the same problem as does our original version of <code>integral</code>. Modify the function so that it expects the <code>integrand</code> as a delayed argument and hence can be used in the <code>solve</code>function shown above.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Definitions used below.
    def error(*args):
        """Abort with the given message (Source Academy ``error``)."""
        raise Exception('Error: ' + ' '.join((str(a) for a in args)))
    
    def head(p):
        return p[0]
    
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
    
    def stream_ref(s, n):
        if n < 0:
            error('stream_ref: index out of bounds')
        while n > 0:
            s = stream_tail(s)
            n -= 1
        return head(s)
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return [stream_ref(solve(lambda y: y, 1, 0.001), 1000), take(integral(lambda: stream_from([1, 2]), 0, 0.5), 3)]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-77.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-77.solution.py mode=raw}
    ```

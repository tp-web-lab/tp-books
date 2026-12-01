---
math: latexmath
---

Title
: Exercise 3.82

Prompt
:
    Redo exercise <a href="../3.1.2.md#ex-3.5">3.5</a> on Monte Carlo integration in terms of streams. The stream version of <code>estimate_integral</code> will not have an argument telling how many trials to perform. Instead, it will produce a stream of estimates based on successively more trials.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Definitions used below.
    def head(p):
        return p[0]
    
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
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        estimates = estimate_integral(lambda x, y: x * x + y * y <= 1, -1, 1, -1, 1)
        results = []
        for n in range(1, 10001):
            if n in (100, 1000, 10000):
                results.append(head(estimates))
            if n < 10000:
                estimates = stream_tail(estimates)
        return results
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-82.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-82.solution.py mode=raw}
    ```

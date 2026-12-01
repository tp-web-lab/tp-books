---
math: latexmath
---

Title
: Exercise 3.56

Prompt
:
    A famous problem, first raised by R. Hamming, is to enumerate, in ascending order with no repetitions, all positive integers with no prime factors other than 2, 3, or 5. One obvious way to do this is to simply test each integer in turn to see whether it has any factors other than 2, 3, and 5. But this is very inefficient, since, as the integers get larger, fewer and fewer of them fit the requirement. As an alternative, let us call the required stream of numbers <code>S</code> and notice the following facts about it. 
    
    <ul><li><code>S</code> begins with 1. </li><li> The elements of <code>scale_stream(S, 2)</code> are also elements of <code>S</code>. </li><li> The same is true for <code>scale_stream(S, 3)</code> and <code>scale_stream(S, 5)</code>. </li><li> These are all the elements of <code>S</code>. </li></ul>
    
     Now all we have to do is combine elements from these sources. For this we define a function<code>merge</code> that combines two ordered streams into one ordered result stream, eliminating repetitions: 
    
    ```python
    def merge(s1, s2):
        if is_none(s1):
            return s2
        elif is_none(s2):
            return s1
        else:
            s1head = head(s1)
            s2head = head(s2)
            return (pair(s1head, lambda: merge(stream_tail(s1), s2))
                        if s1head < s2head
                    else pair(s2head, lambda: merge(s1, stream_tail(s2)))
                        if s1head > s2head
                    else pair(s1head, lambda: merge(stream_tail(s1), stream_tail(s2))))
    ```
    
     Then the required stream may be constructed with <code>merge</code>, as follows: 
    
    ```python
    S = pair(1, lambda: merge(..., ...))
    ```
    
     Fill in the missing expressions in the places marked 〈??〉 above.
    
    Replace each `...` placeholder with the missing code.
    
    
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
    
    def is_none(x):
        return x is None
    
    def pair(a, b):
        return [a, b]
    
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
    
    def eval_stream(s, n):
        if n < 0:
            error('eval_stream expects a nonnegative count, but encountered', n)
        elements = []
        while n > 0 and (not is_none(s)):
            elements.append(head(s))
            s = stream_tail(s)
            n -= 1
        result = None
        for x in reversed(elements):
            result = pair(x, result)
        return result
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        S = pair(1, lambda: merge(scale_stream(S, 2), merge(scale_stream(S, 3), scale_stream(S, 5))))
        return eval_stream(S, 50)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-56.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-3-56.solution.py mode=raw}
    ```

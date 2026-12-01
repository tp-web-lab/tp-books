---
math: latexmath
---

Title
: Exercise 2.36

Prompt
:
    The function<code>reduce_n</code> is similar to <code>reduce</code> except that it takes as its third argument a sequence of sequences, which are all assumed to have the same number of elements. It applies the designated accumulation function to combine all the first elements of the sequences, all the second elements of the sequences, and so on, and returns a sequence of the results. For instance, if <code>s</code> is a sequence containing four sequences 
    
    ```python
    llist(llist(1, 2, 3), llist(4, 5, 6), llist(7, 8, 9), llist(10, 11, 12))
    ```
    
     then the value of <code>reduce_n(plus, 0, s)</code> should be the sequence <code>llist(22, 26, 30)</code>. Fill in the missing expressions in the following definition of <code>reduce_n</code>: 
    
    ```python
    def reduce_n(op, init, seqs):
        return (None if is_none(head(seqs))
                else pair(reduce(op, init, ...),
                          reduce_n(op, init, ...)))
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
        seq_seq = llist(llist(1, 2, 3), llist(4, 5, 6), llist(7, 8, 9), llist(10, 11, 12))
        return reduce_n(plus, 0, seq_seq)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-36.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-36.solution.py mode=raw}
    ```

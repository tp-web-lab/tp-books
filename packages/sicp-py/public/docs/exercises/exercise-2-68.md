---
math: latexmath
---

Title
: Exercise 2.68

Prompt
:
    The <code>encode</code>function takes as arguments a message and a tree and produces the linked list of bits that gives the encoded message. 
    
    ```python
    def encode(message, tree):
        return (None
                if is_none(message)
                else append(encode_symbol(head(message), tree),
                            encode(tail(message), tree)))
    ```
    
     The function <code>encode_symbol</code>, which you must write, returns the linked list of bits that encodes a given symbol according to a given tree. You should design <code>encode_symbol</code> so that it signals an error if the symbol is not in the tree at all. Test your function by encoding the result you obtained in exercise <a href="../2.3.4.md#ex-2.67">2.67</a> with the sample tree and seeing whether it is the same as the original sample message.
    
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
        sample_tree = make_code_tree(make_leaf('A', 4), make_code_tree(make_leaf('B', 2), make_code_tree(make_leaf('D', 1), make_leaf('C', 1))))
        sample_message = llist(0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1, 1, 0)
        return encode(decode(sample_message, sample_tree), sample_tree) == sample_message
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-68.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-68.solution.py mode=raw}
    ```

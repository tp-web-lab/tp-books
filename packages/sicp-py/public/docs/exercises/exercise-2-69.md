---
math: latexmath
---

Title
: Exercise 2.69

Prompt
:
    The following function takes as its argument a linked list of symbol-frequency pairs (where no symbol appears in more than one pair) and generates a Huffman encoding tree according to the Huffman algorithm. 
    
    ```python
    def generate_huffman_tree(pairs):
        return successive_merge(make_leaf_set(pairs))
    ```
    
     The function <code>make_leaf_set</code> that transforms the linked list of pairs into an ordered set of leaves is given above. Write the function <code>successive_merge</code> using <code>make_code_tree</code> to successively merge the smallest-weight elements of the set until there is only one element left, which is the desired Huffman tree. (This function is slightly tricky, but not really complicated. If you find yourself designing a complex function, then you are almost certainly doing something wrong. You can take significant advantage of the fact that we are using an ordered set representation.)
    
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
        sample_frequencies = llist(llist('A', 4), llist('B', 2), llist('C', 1), llist('D', 1))
        return sample_tree == generate_huffman_tree(sample_frequencies)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-69.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-69.solution.py mode=raw}
    ```

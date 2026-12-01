---
math: latexmath
---

Title
: Exercise 2.69

Prompt
:
    The following function takes as its argument a list of symbol-frequency pairs (where no symbol appears in more than one pair) and generates a Huffman encoding tree according to the Huffman algorithm. 
    
    <span id="example-2.3.4-12"></span>
    
    
    
    ```javascript
    function generate_huffman_tree(pairs) {
        return successive_merge(make_leaf_set(pairs));
    }
    ```
    
     The function <code>make_leaf_set</code> that transforms the list of pairs into an ordered set of leaves is given above. Write the function <code>successive_merge</code> using <code>make_code_tree</code> to successively merge the smallest-weight elements of the set until there is only one element left, which is the desired Huffman tree. (This function is slightly tricky, but not really complicated. If you find yourself designing a complex function, then you are almost certainly doing something wrong. You can take significant advantage of the fact that we are using an ordered set representation.)

Program
:
    ```javascript
    function run_exercise() {
      throw new Error("Implement this exercise");
    }
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-69.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-69.solution.js mode=raw}
    ```

    <span id="example-2.3.4-13"></span>
    
    
    
    ```javascript
    function successive_merge(leaves) {
        return length(leaves) === 1
               ? head(leaves)
               : successive_merge(
                     adjoin_set(
                         make_code_tree(head(leaves),
                                        head(tail(leaves))),
                         tail(tail(leaves))));
    }
    ```

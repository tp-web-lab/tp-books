---
math: latexmath
---

Title
: Exercise 2.68

Prompt
:
    The <code>encode</code>function takes as arguments a message and a tree and produces the list of bits that gives the encoded message. 
    
    <span id="example-2.3.4-10"></span>
    
    
    
    ```javascript
    function encode(message, tree) {
        return is_null(message)
               ? null
               : append(encode_symbol(head(message), tree),
                        encode(tail(message), tree));
    }
    ```
    
     The function <code>encode_symbol</code>, which you must write, returns the list of bits that encodes a given symbol according to a given tree. You should design <code>encode_symbol</code> so that it signals an error if the symbol is not in the tree at all. Test your function by encoding the result you obtained in exercise <a href="../2.3.4.md#ex-2.67">2.67</a> with the sample tree and seeing whether it is the same as the original sample message.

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
: `exercise-2-68.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-68.solution.js mode=raw}
    ```

    <span id="example-2.3.4-11"></span>
    
    
    
    ```javascript
    function encode_symbol(symbol, tree) {
        function contains_symbol(symbol, current_tree) {
            return ! is_null(member(symbol, symbols(current_tree)));
        }
        if (is_leaf(tree)) {
            return null;
        } else {
            const left_tree = left_branch(tree);
    	const right_tree = right_branch(tree);
    	return contains_symbol(symbol, left_tree)
                   ? pair(0, encode_symbol(symbol, left_tree))
                   : contains_symbol(symbol, right_tree)
                   ? pair(1, encode_symbol(symbol, right_tree))
                   : error("symbol not found -- encode_symbol");
        }
    }
    ```

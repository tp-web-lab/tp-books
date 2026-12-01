---
math: latexmath
---

Title
: Exercise 2.60

Prompt
:
    We specified that a set would be represented as a list with no duplicates. Now suppose we allow duplicates. For instance, the set <tp-math value="\{1,2,3\}"></tp-math> could be represented as the list <code>list(2, 3, 2, 1, 3,</code><code>2, 2)</code>. Design functions<code>is_element_of_set</code>, <code>adjoin_set</code>,<code>union_set</code>, and <code>intersection_set</code> that operate on this representation. How does the efficiency of each compare with the corresponding function for the non-duplicate representation? Are there applications for which you would use this representation in preference to the non-duplicate one?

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
: `exercise-2-60.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-60.solution.js mode=raw}
    ```

    The functions <code>is_element_of_set</code> and <code>intersection_set</code> remain unchanged. Here is the new implementation of <code>adjoin_set</code> and <code>union_set</code>. 
    
    <span id="example-2.3.3-5"></span>
    
    
    
    ```javascript
    function adjoin_set(x, set) {
        return pair(x, set);
    }
    function union_set(set1, set2) {
        return append(set1, set2);
    }
    ```
    
     In the version with no duplicates, the required number of steps for <code>is_element_of_set</code> and <code>adjoin_set</code> has an order of growth of <tp-math value="O(n)"></tp-math>, where <tp-math value="n"></tp-math> is the number of element occurrences in the given representation, and the required number of steps for <code>intersection_set</code> and <code>union_set</code> has an order of growth of <tp-math value="O(n m)"></tp-math>, where <tp-math value="n"></tp-math> is the number of element occurrences in the representation of the first set and <tp-math value="m"></tp-math> is the number of element occurrences in the representation of the second set. In the version that allows duplicates, the number of steps for <code>adjoin_set</code> shrinks to <tp-math value="O(n)"></tp-math>, and the number of steps for <code>union_set</code> shrinks to <tp-math value="O(n)"></tp-math>. However, note that the number of element occurrences may be much larger in the second version, because many duplicates may accumulate. For applications where duplicate elements are rare, the version that allows duplicates is preferrable.

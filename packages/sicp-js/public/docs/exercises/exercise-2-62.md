---
math: latexmath
---

Title
: Exercise 2.62

Prompt
:
    Give a <tp-math value="\Theta(n)"></tp-math> implementation of <code>union_set</code> for sets represented as ordered lists.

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
: `exercise-2-62.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-62.solution.js mode=raw}
    ```

    <span id="example-2.3.3-7"></span>
    
    
    
    ```javascript
    function union_set(set1, set2) {
        if (is_null(set1)) {
            return set2;
        } else if (is_null(set2)) {
            return set1;
        } else {
          const x1 = head(set1);
          const x2 = head(set2);
          return x1 === x2
                 ? pair(x1, union_set(tail(set1),
                                      tail(set2)))
                 : x1 < x2 
                 ? pair(x1, union_set(tail(set1), set2))
                 : pair(x2, union_set(set1, tail(set2)));
        }
    }
    ```
    
    
    
    <span id="example-2.3.3-8"></span>
    
    
    
    ```javascript
    union_set(
       adjoin_set(10, adjoin_set(20, adjoin_set(30, null))),
       adjoin_set(10, adjoin_set(15, adjoin_set(20, null))));
    ```

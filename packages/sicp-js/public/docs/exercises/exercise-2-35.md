---
math: latexmath
---

Title
: Exercise 2.35

Prompt
:
    Redefine <code>count_leaves</code> from section <a href="../2.2.2.md">2.2.2</a> as an accumulation: 
    
    <p></p><p>function count_leaves(t) {</p><p>    return accumulate(<tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>, <tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>, map(<tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>, <tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>));</p><p>}</p>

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
: `exercise-2-35.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-35.solution.js mode=raw}
    ```

    <span id="example-2.2.3-24"></span>
    
    
    
    ```javascript
    function count_leaves(t) {
        return accumulate((leaves, total) => leaves + total,
                          0, 
    		      map(sub_tree => is_pair(sub_tree)
    		                      ? count_leaves(sub_tree)
                                          : 1,
    			  t));
    }
    ```

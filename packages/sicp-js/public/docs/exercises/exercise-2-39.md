---
math: latexmath
---

Title
: Exercise 2.39

Prompt
:
    Complete the following definitions of <code>reverse</code> (exercise <a href="../2.2.1.md#ex-2.18">2.18</a>) in terms of <code>fold_right</code> and <code>fold_left</code> from exercise <a href="../2.2.3.md#ex-2.38">2.38</a>: 
    
    <p></p><p>function reverse(sequence) {</p><p>    return fold_right((x, y) =&gt; <tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>, null, sequence);</p><p>}</p>
    
    
    
    <p></p><p>function reverse(sequence) {</p><p>    return fold_left((x, y) =&gt; <tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>, null, sequence);</p><p>}</p>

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
: `exercise-2-39.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-39.solution.js mode=raw}
    ```

    <span id="example-2.2.3-41"></span>
    
    
    
    ```javascript
    reverse(list(1, 4, 5, 9, 16, 25));
    ```
    
    
    
    <span id="example-2.2.3-42"></span>
    
    
    
    ```javascript
    function reverse(sequence) {
        return fold_right((x, y) => append(y, list(x)), 
                          null, sequence);
    }
    ```
    
    
    
    <span id="example-2.2.3-43"></span>
    
    
    
    ```javascript
    function reverse(sequence) {
        return fold_left((x, y) => pair(y, x), null, sequence);
    }
    ```

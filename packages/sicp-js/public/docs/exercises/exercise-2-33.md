---
math: latexmath
---

Title
: Exercise 2.33

Prompt
:
    Fill in the missing expressions to complete the following definitions of some basic list-manipulation operations as accumulations: 
    
    <p></p><p>function map(f, sequence) {</p><p>    return accumulate((x, y) =&gt; <tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>, </p><p>                      null, sequence);</p><p>}</p><p>function append(seq1, seq2) {</p><p>    return accumulate(pair, <tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>, <tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>);</p><p>}</p><p>function length(sequence) {</p><p>    return accumulate(<tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>, 0, sequence);</p><p>}</p>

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
: `exercise-2-33.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-33.solution.js mode=raw}
    ```

    <span id="example-2.2.3-21"></span>
    
    
    
    ```javascript
    function map(f, sequence) {
        return accumulate((x, y) => pair(f(x), y),
                          null, 
                          sequence);
    }
    function append(seq1, seq2) {
        return accumulate(pair, seq2, seq1);
    }
    function length(sequence) {
        return accumulate((x, y) => y + 1,
                          0, 
                          sequence);
    }
    ```

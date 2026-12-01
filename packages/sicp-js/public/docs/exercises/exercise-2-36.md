---
math: latexmath
---

Title
: Exercise 2.36

Prompt
:
    The function<code>accumulate_n</code> is similar to <code>accumulate</code> except that it takes as its third argument a sequence of sequences, which are all assumed to have the same number of elements. It applies the designated accumulation function to combine all the first elements of the sequences, all the second elements of the sequences, and so on, and returns a sequence of the results. For instance, if <code>s</code> is a sequence containing four sequences 
    
    <span id="example-2.2.3-25"></span>
    
    
    
    ```javascript
    list(list(1, 2, 3), list(4, 5, 6), list(7, 8, 9), list(10, 11, 12))
    ```
    
     then the value of <code>accumulate_n(plus, 0, s)</code> should be the sequence <code>list(22, 26, 30)</code>. Fill in the missing expressions in the following definition of <code>accumulate_n</code>: 
    
    <p></p><p>function accumulate_n(op, init, seqs) {</p><p>    return is_null(head(seqs))</p><p>           ? null</p><p>           : pair(accumulate(op, init, <tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>), </p><p>                  accumulate_n(op, init, <tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>));</p><p>}</p>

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
: `exercise-2-36.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-36.solution.js mode=raw}
    ```

    <span id="example-2.2.3-26"></span>
    
    
    
    ```javascript
    function accumulate_n(op, init, seqs) {
        return is_null(head(seqs))
               ? null
               : pair(accumulate(op, init, map(x => head(x), seqs)),
                      accumulate_n(op, init, map(x => tail(x), seqs)));
    }
    ```

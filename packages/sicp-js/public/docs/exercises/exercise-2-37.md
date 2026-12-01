---
math: latexmath
---

Title
: Exercise 2.37

Prompt
:
    Suppose we represent vectors <tp-math value="v=(v_{i})"></tp-math> as sequences of numbers, and matrices <tp-math value="m=(m_{ij})"></tp-math> as sequences of vectors (the rows of the matrix). For example, the matrix <tp-math displaystyle value=" \left[ 
          \begin{array}{llll}
          1 &amp; 2 &amp; 3 &amp; 4\\
          4 &amp; 5 &amp; 6 &amp; 6\\
          6 &amp; 7 &amp; 8 &amp; 9\\
          \end{array}
          \right] "></tp-math> is represented as the following sequence: 
    
    <span id="example-2.2.3-27"></span>
    
    
    
    ```javascript
    list(list(1, 2, 3, 4),
         list(4, 5, 6, 6),
         list(6, 7, 8, 9))
    ```
    
     With this representation, we can use sequence operations to concisely express the basic matrix and vector operations. These operations (which are described in any book on matrix algebra) are the following: 
    
    <table><tr><td><code>dot_product(</code><tp-math value="v"></tp-math><code>, 	  </code><tp-math value="w"></tp-math><code>)</code></td><td> returns the sum <tp-math value="\sum_{i}v_{i} w_{i}"></tp-math>; </td></tr><tr><td><code>matrix_times_vector(</code><tp-math value="m"></tp-math><code>, 	  </code><tp-math value="v"></tp-math><code>)</code></td><td> returns the vector <tp-math value="t"></tp-math>, where <tp-math value="t_{i} =\sum_{j}m_{ij}v_{j}"></tp-math>; </td></tr><tr><td><code>matrix_times_matrix(</code><tp-math value="m"></tp-math><code>, 	  </code><tp-math value="n"></tp-math><code>)</code></td><td> returns the matrix <tp-math value="p"></tp-math>, where <tp-math value="p_{ij}=\sum_{k} m_{ik}n_{kj}"></tp-math>; </td></tr><tr><td><code>transpose(</code><tp-math value="m"></tp-math><code>)</code></td><td> returns the matrix <tp-math value="n"></tp-math>, where <tp-math value="n_{ij}=m_{ji}"></tp-math>. </td></tr></table>
    
     We can define the dot product as<tp-ref href="^note-2.2.3-4"></tp-ref>
    
    <span id="example-2.2.3-28"></span>
    
    
    
    ```javascript
    function dot_product(v, w) {
        return accumulate(plus, 0, accumulate_n(times, 1, list(v, w)));
    }
    ```
    
     Fill in the missing expressions in the following functions for computing the other matrix operations. (The function<code>accumulate_n</code> is declared in exercise <a href="../2.2.3.md#ex-2.36">2.36</a>.) 
    
    <p></p><p>function matrix_times_vector(m, v) {</p><p>    return map(<tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>, m);</p><p>}</p><p>function transpose(mat) {</p><p>    return accumulate_n(<tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>, <tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>, mat);</p><p>}</p><p>function matrix_times_matrix(m, n) {</p><p>    const cols = transpose(n);</p><p>    return map(<tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>, m);</p><p>}</p>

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
: `exercise-2-37.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-37.solution.js mode=raw}
    ```

    <span id="example-2.2.3-29"></span>
    
    
    
    ```javascript
    function matrix_times_vector(m, v) {
        return map(row => dot_product(row, v), m);
    }
    function transpose(mat) {
        return accumulate_n(pair, null, mat);
    }
    function matrix_times_matrix(n, m) {
        const cols = transpose(m);
        return map(x => map(y => dot_product(x, y), cols), n);
    }
    ```

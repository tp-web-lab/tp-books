---
math: latexmath
---

Title
: Exercise 3.59

Prompt
:
    In section <a href="../2.5.3.md">2.5.3</a> we saw how to implement a polynomial arithmetic system representing polynomials as lists of terms. In a similar way, we can work with <em>power series</em>, such as <tp-math displaystyle value="
        \begin{array}{rll}
        e^{x} &amp;=&amp;
        1+x+\dfrac{x^{2}}{2}+\dfrac{x^{3}}{3\cdot2}
                           +\dfrac{x^{4}}{4\cdot 3\cdot 2}+\cdots, \\[9pt]
        \cos x &amp;=&amp; 1-\dfrac{x^{2}}{2}+\dfrac{x^{4}}{4\cdot 3\cdot 2}-\cdots, \\[9pt]
        \sin x &amp;=&amp; x-\dfrac{x^{3}}{3\cdot 2}
                              +\dfrac{x^{5}}{5\cdot 4\cdot 3\cdot 2}- \cdots,
        \end{array}
        "></tp-math> represented as infinite streams. We will represent the series <tp-math value="a_0 + a_1 x + a_2 x^2 + a_3 x^3 + \cdots"></tp-math> as the stream whose elements are the coefficients <tp-math value="a_0, a_1, a_2, a_3,"></tp-math>…. 
    
    <ol><li> The integral of the series <tp-math value="a_0 + a_1 x + a_2 x^2 + a_3 x^3 + \cdots"></tp-math> is the series <tp-math displaystyle value="
    	\begin{array}{l}
             c + a_0 x + \frac{1}{2}a_1 x^2 + \frac{1}{3}a_2 x^3 + \frac{1}{4}a_3
             x^4 + \cdots
    	 \end{array}
    	 "></tp-math> where <tp-math value="c"></tp-math> is any constant. Define a function<code>integrate_series</code> that takes as input a stream <tp-math value="a_0, a_1, a_2,\ldots"></tp-math> representing a power series and returns the stream <tp-math value="a_0, \frac{1}{2}a_1, \frac{1}{3}a_2,\ldots"></tp-math> of coefficients of the nonconstant terms of the integral of the series. (Since the result has no constant term, it doesn't represent a power series; when we use <code>integrate_series</code>, we will use <code>pair</code> to adjoin the appropriate constant to the beginning of the stream.) </li><li> The function <tp-math value="x\mapsto e^x"></tp-math> is its own derivative. This implies that <tp-math value="e^x"></tp-math> and the integral of <tp-math value="e^x"></tp-math> are the same series, except for the constant term, which is <tp-math value="e^0 = 1"></tp-math>. Accordingly, we can generate the series for <tp-math value="e^x"></tp-math> as 
    
    <span id="example-3.5.2-24"></span>
    
    
    
    ```javascript
    const exp_series = pair(1, () => integrate_series(exp_series));
    ```
    
     Show how to generate the series for sine and cosine, starting from the facts that the derivative of sine is cosine and the derivative of cosine is the negative of sine: 
    
    <p></p><p>const cosine_series = pair(1, <tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>);</p><p>const sine_series = pair(0, <tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>);</p>
    
    </li></ol>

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
: `exercise-3-59.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-3-59.solution.js mode=raw}
    ```

    <span id="example-3.5.2-25"></span>
    
    
    
    ```javascript
    function integrate_series(s) {
        function helper(ss, iter) {
            return pair(head(ss) / iter, () => helper(stream_tail(ss), iter + 1));
        }
        return helper(s, 1);
    }
    
    const cos_series = pair(1, () => integrate_series(
            pair(0, 
                () => stream_map(
                        (x) => (-x), 
                        integrate_series(cos_series)))));
                        
    const sin_series = pair(0, () => integrate_series(
            pair(1,
                () => integrate_series(
                    stream_map(x => -x, sin_series)
                    ))
            ));
    ```

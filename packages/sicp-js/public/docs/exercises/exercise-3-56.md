---
math: latexmath
---

Title
: Exercise 3.56

Prompt
:
    A famous problem, first raised by R. Hamming, is to enumerate, in ascending order with no repetitions, all positive integers with no prime factors other than 2, 3, or 5. One obvious way to do this is to simply test each integer in turn to see whether it has any factors other than 2, 3, and 5. But this is very inefficient, since, as the integers get larger, fewer and fewer of them fit the requirement. As an alternative, let us call the required stream of numbers <code>S</code> and notice the following facts about it. 
    
    <ul><li><code>S</code> begins with 1. </li><li> The elements of <code>scale_stream(S, 2)</code> are also elements of <code>S</code>. </li><li> The same is true for <code>scale_stream(S, 3)</code> and <code>scale_stream(S, 5)</code>. </li><li> These are all the elements of <code>S</code>. </li></ul>
    
     Now all we have to do is combine elements from these sources. For this we define a function<code>merge</code> that combines two ordered streams into one ordered result stream, eliminating repetitions: 
    
    <span id="example-3.5.2-20"></span>
    
    
    
    ```javascript
    function merge(s1, s2) {
        if (is_null(s1)) {
            return s2;
        } else if (is_null(s2)) {
            return s1;
        } else {
            const s1head = head(s1);
            const s2head = head(s2);
            return s1head < s2head
                   ? pair(s1head, () => merge(stream_tail(s1), s2))
                   : s1head > s2head
                   ? pair(s2head, () => merge(s1, stream_tail(s2)))
                   : pair(s1head, () => merge(stream_tail(s1), stream_tail(s2)));
        }
    }
    ```
    
     Then the required stream may be constructed with <code>merge</code>, as follows: 
    
    <p></p><p>const S = pair(1, () =&gt; merge(<tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>, <tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>));</p>
    
     Fill in the missing expressions in the places marked 〈??〉 above.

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
: `exercise-3-56.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-3-56.solution.js mode=raw}
    ```

    <span id="example-3.5.2-21"></span>
    
    
    
    ```javascript
    const S = pair(1, () => merge(scale_stream(S, 2),
                                  merge(scale_stream(S, 3),
                                        scale_stream(S, 5))));
    ```

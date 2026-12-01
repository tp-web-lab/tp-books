---
math: latexmath
---

Title
: Exercise 2.21

Prompt
:
    The function<code>square_list</code> takes a list of numbers as argument and returns a list of the squares of those numbers. 
    
    <span id="example-2.2.1-43"></span>
    
    
    
    ```javascript
    square_list(list(1, 2, 3, 4));
    ```
    
    
    
    ```text
    [1, [4, [9, [16, null]]]]
    ```
    
     Here are two different definitions of <code>square_list</code>. Complete both of them by filling in the missing expressions: 
    
    <p></p><p>function square_list(items) {</p><p>    return is_null(items) </p><p>           ? null</p><p>           : pair(<tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>, <tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>);</p><p>}</p>
    
    
    
    <p></p><p>function square_list(items) {</p><p>   return map(<tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>, <tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>);</p><p>}</p>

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
: `exercise-2-21.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-21.solution.js mode=raw}
    ```

    <span id="example-2.2.1-44"></span>
    
    
    
    ```javascript
    function square_list(items) {
        return is_null(items)
               ? null
               : pair(square(head(items)),
    	          square_list(tail(items)));
    }
    ```
    
    
    
    <span id="example-2.2.1-45"></span>
    
    
    
    ```javascript
    function square_list(items) {
        return map(square, items);
    }
    ```

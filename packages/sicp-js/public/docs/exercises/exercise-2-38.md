---
math: latexmath
---

Title
: Exercise 2.38

Prompt
:
    The <code>accumulate</code>function is also known as <code>fold_right</code>, because it combines the first element of the sequence with the result of combining all the elements to the right. There is also a <code>fold_left</code>, which is similar to <code>fold_right</code>, except that it combines elements working in the opposite direction: 
    
    <span id="example-2.2.3-30"></span>
    
    
    
    ```javascript
    function fold_left(op, initial, sequence) {
        function iter(result, rest) {
            return is_null(rest)
                   ? result
                   : iter(op(result, head(rest)), 
                          tail(rest));
        }
        return iter(initial, sequence);
    }
    ```
    
     What are the values of 
    
    <span id="example-2.2.3-31"></span>
    
    
    
    ```javascript
    fold_right(divide, 1, list(1, 2, 3));
    ```
    
    
    
    <span id="example-2.2.3-32"></span>
    
    
    
    ```javascript
    fold_left(divide, 1, list(1, 2, 3));
    ```
    
    
    
    <span id="example-2.2.3-33"></span>
    
    
    
    ```javascript
    fold_right(list, null, list(1, 2, 3));
    ```
    
    
    
    <span id="example-2.2.3-34"></span>
    
    
    
    ```javascript
    fold_left(list, null, list(1, 2, 3));
    ```
    
     Give a property that <code>op</code> should satisfy to guarantee that <code>fold_right</code> and <code>fold_left</code> will produce the same values for any sequence.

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
: `exercise-2-38.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-38.solution.js mode=raw}
    ```

    <ol><li>
    
    <span id="example-2.2.3-35"></span>
    
    
    
    ```javascript
    1.5
    ```
    
    </li><li>
    
    <span id="example-2.2.3-36"></span>
    
    
    
    ```javascript
    0.16666666666666666
    ```
    
    </li><li>
    
    <span id="example-2.2.3-37"></span>
    
    
    
    ```javascript
    [1, [[2, [[3, [null, null]], null]], null]]
    ```
    
    </li><li>
    
    <span id="example-2.2.3-38"></span>
    
    
    
    ```javascript
    [[[null, [1, null]], [2, null]], [3, null]]
    ```
    
    </li></ol>
    
     We can guarantee that <code>fold_right</code> and <code>fold_left</code> produce the same values for any sequence, if we require that <code>op</code> is commutative and associative. They also produce the same values, if <code>op</code> is just associative and the argument <code>initial</code> is a left and right neutral element with respect to <code>op</code>. 
    
    <span id="example-2.2.3-39"></span>
    
    
    
    ```javascript
    fold_right(plus, 0, list(1, 2, 3));
    ```
    
    
    
    <span id="example-2.2.3-40"></span>
    
    
    
    ```javascript
    fold_left(plus, 0, list(1, 2, 3));
    ```

---
math: latexmath
---

Title
: Exercise 3.19

Prompt
:
    Redo exercise <a href="../3.3.1.md#ex-3.18">3.18</a> using an algorithm that takes only a constant amount of space. (This requires a very clever idea.)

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
: `exercise-3-19.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-3-19.solution.js mode=raw}
    ```

    Define a fast pointer and a slow pointer. The fast pointer goes forward 2 steps every time, while the slow pointer goes forward 1 step every time. If there is a cycle in the list, the fast pointer will eventually catch up with the slow pointer. 
    
    <span id="example-3.3.1-31"></span>
    
    
    
    ```javascript
    function contains_cycle(x) {
        function detect_cycle(fast, slow) {
            return is_null(fast) || is_null(tail(fast))
                   ? false
                   : fast === slow
                   ? true
                   : detect_cycle(tail(tail(fast)), tail(slow));
        }
        return detect_cycle(tail(x), x);
    }
    ```

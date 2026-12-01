---
math: latexmath
---

Title
: Exercise 3.50

Prompt
:
    Declare a function <code>stream_map_2</code> that takes a binary function and two streams as arguments and returns a stream whose elements are the results of applying the function pairwise to the corresponding elements of the argument streams. 
    
    <span id="example-3.5.1-18"></span>
    
    
    
    ```javascript
    function stream_map_2(f, s1, s2) {
        ...
    }
    ```
    
     Similar to <code>stream_map_optimized</code>, declare a function <code>stream_map_2_optimized</code> by modifying your <code>stream_map_2</code> such that the result stream employs memoization.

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
: `exercise-3-50.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-3-50.solution.js mode=raw}
    ```

    <span id="example-3.5.1-19"></span>
    
    
    
    ```javascript
    function stream_map_2(f, s1, s2) {
        return is_null(s1) || is_null(s2)
            ? null
            : pair(f(head(s1), head(s2)),
                    () => stream_map_2(f, stream_tail(s1), stream_tail(s2)));
    }
    
    function stream_map_2_optimized(f, s1, s2) {
        return is_null(s1) || is_null(s2)
            ? null
            : pair(f(head(s1), head(s2)),
                    memo(() => stream_map_2_optimized(f, stream_tail(s1), stream_tail(s2))));
    }
    ```

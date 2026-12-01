---
math: latexmath
---

Title
: Exercise 2.54

Prompt
:
    Two lists are said to be <code>equal</code> if they contain equal elements arranged in the same order. For example, 
    
    <span id="example-2.3.1-20"></span>
    
    
    
    ```javascript
    equal(list("this", "is", "a", "list"), list("this", "is", "a", "list"))
    ```
    
     is true, but 
    
    <span id="example-2.3.1-21"></span>
    
    
    
    ```javascript
    equal(list("this", "is", "a", "list"), list("this", list("is", "a"), "list"))
    ```
    
     is false. To be more precise, we can define <code>equal</code> recursively in terms of the basic <code>===</code> equality of numbers and strings by saying that <code>a</code> and <code>b</code> are <code>equal</code> if they are both strings or both numbers and they are <code>===</code>, or if they are both pairs such that <code>head(a)</code> is <code>equal</code> to <code>head(b)</code> and <code>tail(a)</code> is <code>equal</code> to <code>tail(b)</code>. Using this idea, implement <code>equal</code> as a function.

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
: `exercise-2-54.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-54.solution.js mode=raw}
    ```

    The following function implements general structural equality for chapters 1 and 2, assuming that <code>===</code> can only be applied to two numbers or two strings, and otherwise report an error. The <code>equal</code> function below will only encounter an error when both arguments are functions, because it is not clear in chapters 1 and 2 what equality on functions would mean. 
    
    <span id="example-2.3.1-22"></span>
    
    
    
    ```javascript
    function equal(xs, ys) {
        return is_pair(xs)
               ? (is_pair(ys) &&
                  equal(head(xs), head(ys)) && 
                  equal(tail(xs), tail(ys)))
               : is_null(xs)
               ? is_null(ys)
               : is_number(xs)
               ? (is_number(ys) && xs === ys)
               : is_boolean(xs)
               ? (is_boolean(ys) && ((xs && ys) || (!xs && !ys)))
               : is_string(xs)
               ? (is_string(ys) && xs === ys)
               : is_undefined(xs)
               ? is_undefined(ys)
               : // we know now that xs is a function
                 (is_function(ys) && xs === ys);
    }
    ```
    
     In chapter 3, we extend <code>===</code> such that it can be applied to any value and give meaningful results (pointer equality). The <code>equal</code> function above will still be valid with this extended meaning of <code>===</code>, but can be simplified as follows: 
    
    <span id="example-2.3.1-23"></span>
    
    
    
    ```javascript
    function equal(xs, ys) {
        return is_pair(xs)
               ? (is_pair(ys) &&
                  equal(head(xs), head(ys)) && 
                  equal(tail(xs), tail(ys)))
               : xs === ys;
    }
    ```

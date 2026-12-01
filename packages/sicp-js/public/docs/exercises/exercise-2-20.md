---
math: latexmath
---

Title
: Exercise 2.20

Prompt
:
    In the presence of higher-order functions, it is not strictly necessary for functions to have multiple parameters; one would suffice. If we have a function such as <code>plus</code> that naturally requires two arguments, we could write a variant of the function to which we pass the arguments one at a time. An application of the variant to the first argument could return a function that we can then apply to the second argument, and so on. This practice—called <em>currying</em> and named after the American mathematician and logician Haskell Brooks Curry—is quite common in programming languages such as Haskell and OCaml. In JavaScript, a curried version of <code>plus</code> looks as follows. 
    
    <span id="example-2.2.1-28"></span>
    
    
    
    ```javascript
    function plus_curried(x) {	    
        return y => x + y;
    }
    ```
    
     Write a function <code>brooks</code> that takes a curried function as first argument and as second argument a list of arguments to which the curried function is then applied, one by one, in the given order. For example, the following application of <code>brooks</code> should have the same effect as <code>plus_curried(3)(4)</code>: 
    
    <span id="example-2.2.1-29"></span>
    
    
    
    ```javascript
    brooks(plus_curried, list(3, 4));
    ```
    
    
    
    ```text
    7
    ```
    
     While we are at it, we might as well curry the function <code>brooks</code>! Write a function <code>brooks_curried</code> that can be applied as follows: 
    
    <span id="example-2.2.1-30"></span>
    
    
    
    ```javascript
    brooks_curried(list(plus_curried, 3, 4));
    ```
    
    
    
    ```text
    7
    ```
    
     With this function <code>brooks_curried</code>, what are the results of evaluating the following two statements? 
    
    <span id="example-2.2.1-31"></span>
    
    
    
    ```javascript
    brooks_curried(list(brooks_curried,
                        list(plus_curried, 3, 4)));
    ```
    
    
    
    <span id="example-2.2.1-32"></span>
    
    
    
    ```javascript
    brooks_curried(list(brooks_curried,
                        list(brooks_curried, 
                             list(plus_curried, 3, 4))));
    ```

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
: `exercise-2-20.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-20.solution.js mode=raw}
    ```

    <ol><li>
    
    <span id="example-2.2.1-33"></span>
    
    
    
    ```javascript
    function brooks(f, items) {
        return is_null(items)
               ? f
               : brooks(f(head(items)), tail(items));
    }
    ```
    
    </li><li>
    
    <span id="example-2.2.1-34"></span>
    
    
    
    ```javascript
    function brooks_curried(items) {
        return brooks(head(items), tail(items));
    }
    ```
    
    </li><li> The statement 
    
    <span id="example-2.2.1-35"></span>
    
    
    
    ```javascript
    brooks_curried(list(brooks_curried,
                        list(plus_curried, 3, 4)));
    ```
    
     of course evaluates to 7, as does </li><li>
    
    <span id="example-2.2.1-36"></span>
    
    
    
    ```javascript
    brooks_curried(list(brooks_curried,
                        list(brooks_curried, 
                             list(plus_curried, 3, 4))));
    ```
    
    </li></ol>

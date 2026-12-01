---
math: latexmath
---

Title
: Exercise 2.6

Prompt
:
    In case representing pairs as functions (exercise <a href="../2.1.3.md#ex-2.4">2.4</a>) wasn't mind-boggling enough, consider that, in a language that can manipulate functions, we can get by without numbers (at least insofar as nonnegative integers are concerned) by implementing 0 and the operation of adding 1 as 
    
    <span id="example-2.1.3-5"></span>
    
    
    
    ```javascript
    const zero = f => x => x;
    
    function add_1(n) {
        return f => x => f(n(f)(x));
    }
    ```
    
     This representation is known as <em>Church numerals</em>, after its inventor, Alonzo Church, the logician who invented the <tp-math value="\lambda"></tp-math> calculus. 
    
    <span id="p6"></span>Define <code>one</code> and <code>two</code> directly (not in terms of <code>zero</code> and <code>add_1</code>). (Hint: Use substitution to evaluate <code>add_1(zero)</code>). Give a direct definition of the addition function <code>plus</code> (not in terms of repeated application of <code>add_1</code>).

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
: `exercise-2-6.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-6.solution.js mode=raw}
    ```

    <span id="example-2.1.3-6"></span>
    
    
    
    ```javascript
    const one = f => x => f(x);
    const two = f => x => f(f(x));
    
    function plus(n, m) {
        return f => x => n(f)(m(f)(x));
    }
    
    // testing
    
    const three = plus(one, two);
    
    function church_to_number(c) {
        return c(n => n + 1)(0);
    }
    church_to_number(three);
    ```

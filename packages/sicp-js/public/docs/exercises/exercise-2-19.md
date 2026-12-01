---
math: latexmath
---

Title
: Exercise 2.19

Prompt
:
    Consider the change-counting program of section <a href="../1.2.2.md">1.2.2</a>. It would be nice to be able to easily change the currency used by the program, so that we could compute the number of ways to change a British pound, for example. As the program is written, the knowledge of the currency is distributed partly into the function<code>first_denomination</code> and partly into the function<code>count_change</code> (which knows that there are five kinds of U.S. coins). It would be nicer to be able to supply a list of coins to be used for making change. 
    
    <span id="p8"></span>We want to rewrite the function<code>cc</code> so that its second argument is a list of the values of the coins to use rather than an integer specifying which coins to use. We could then have lists that defined each kind of currency: 
    
    <span id="example-2.2.1-24"></span>
    
    
    
    ```javascript
    const us_coins = list(50, 25, 10, 5, 1);
    const uk_coins = list(100, 50, 20, 10, 5, 2, 1);
    ```
    
     We could then call <code>cc</code> as follows: 
    
    <span id="example-2.2.1-25"></span>
    
    
    
    ```javascript
    cc(100, us_coins);
    ```
    
    
    
    ```text
    292
    ```
    
     To do this will require changing the program <code>cc</code> somewhat. It will still have the same form, but it will access its second argument differently, as follows: 
    
    <span id="example-2.2.1-26"></span>
    
    
    
    ```javascript
    function cc(amount, coin_values) {
        return amount === 0
               ? 1
               : amount < 0 || no_more(coin_values)
               ? 0
               : cc(amount, except_first_denomination(coin_values)) +
                 cc(amount - first_denomination(coin_values), coin_values);
    }
    ```
    
     Define the functions<code>first_denomination</code>, <code>except_first_denomination</code>, and <code>no_more</code> in terms of primitive operations on list structures. Does the order of the list <code>coin_values</code> affect the answer produced by <code>cc</code>? Why or why not?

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
: `exercise-2-19.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-19.solution.js mode=raw}
    ```

    <span id="example-2.2.1-27"></span>
    
    
    
    ```javascript
    function first_denomination(coin_values) {
        return head(coin_values);
    }
    function except_first_denomination(coin_values) {
        return tail(coin_values);
    }
    function no_more(coin_values) {
        return is_null(coin_values);
    }
    ```
    
     The order of the list <code>coin_values</code> does not affect the answer given by any correct solution of the problem, because the given list represents an unordered collection of denominations.

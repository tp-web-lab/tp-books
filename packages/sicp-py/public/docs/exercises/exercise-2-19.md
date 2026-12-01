---
math: latexmath
---

Title
: Exercise 2.19

Prompt
:
    Consider the change-counting program of section <a href="../1.2.2.md">1.2.2</a>. It would be nice to be able to easily change the currency used by the program, so that we could compute the number of ways to change a British pound, for example. As the program is written, the knowledge of the currency is distributed partly into the function<code>first_denomination</code> and partly into the function<code>count_change</code> (which knows that there are five kinds of U.S. coins). It would be nicer to be able to supply a linked list of coins to be used for making change. 
    
    <span id="p8"></span>We want to rewrite the function<code>cc</code> so that its second argument is a linked list of the values of the coins to use rather than an integer specifying which coins to use. We could then have linked lists that defined each kind of currency: 
    
    ```python
    us_coins = llist(50, 25, 10, 5, 1)
    uk_coins = llist(100, 50, 20, 10, 5, 2, 1)
    ```
    
     We could then call <code>cc</code> as follows: 
    
    ```python
    print(cc(100, us_coins))
    ```
    
    
    
    ```text
    292
    ```
    
     To do this will require changing the program <code>cc</code> somewhat. It will still have the same form, but it will access its second argument differently, as follows: 
    
    ```python
    def cc(amount, coin_values):
        return (1 if amount == 0
                else 0 if amount < 0 or no_more(coin_values)
                else cc(amount, except_first_denomination(coin_values)) +
                     cc(amount - first_denomination(coin_values), coin_values))
    ```
    
     Define the functions<code>first_denomination</code>, <code>except_first_denomination</code>, and <code>no_more</code> in terms of primitive operations on linked list structures. Does the order of the linked list<code>coin_values</code> affect the answer produced by <code>cc</code>? Why or why not?
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Definitions used below.
    def pair(a, b):
        return [a, b]
    
    def llist(*args):
        result = None
        for x in reversed(args):
            result = pair(x, result)
        return result
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        us_coins = llist(50, 25, 10, 5, 1)
        uk_coins = llist(100, 50, 20, 10, 5, 2, 1)
        return cc(100, us_coins)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-19.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-2-19.solution.py mode=raw}
    ```

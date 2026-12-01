---
math: latexmath
---

Title
: Exercise 2.32

Prompt
:
    We can represent a set as a list of distinct elements, and we can represent the set of all subsets of the set as a list of lists. For example, if the set is <code>list(1, 2, 3)</code>, then the set of all subsets is 
    
    <span id="example-2.2.2-45"></span>
    
    
    
    ```javascript
    list(null, list(3), list(2), list(2, 3),
         list(1), list(1, 3), list(1, 2),	  
         list(1, 2, 3))
    ```
    
     Complete the following declaration of a function that generates the set of subsets of a set and give a clear explanation of why it works: 
    
    <p></p><p>function subsets(s) {</p><p>    if (is_null(s)) {</p><p>        return list(null);</p><p>    } else {</p><p>        const rest = subsets(tail(s));</p><p>        return append(rest, map(<tp-math value="\langle{}"></tp-math>??<tp-math value="\rangle"></tp-math>, rest));</p><p>    }</p><p>}</p>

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
: `exercise-2-32.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-32.solution.js mode=raw}
    ```

    <span id="example-2.2.2-46"></span>
    
    
    
    ```javascript
    function subsets(s) {
        if (is_null(s)) {
            return list(null);
        } else {
            const rest = subsets(tail(s));
            return append(rest, map(x => pair(head(s), x), rest));
        }
    }
    ```
    
    
    
    ```text
    [ null,
      [ [3, null],
        [ [2, null],
          [ [2, [3, null]],
            [ [1, null],
              [ [1, [3, null]],
                [ [1, [2, null]],
                  [[1, [2, [3, null]]], null]
                ]
              ]
            ]
          ]
        ]	    
      ]
    ]
    ```
    
     The argument starts in a similar way as the argument for the function <code>cc</code> in section <a href="../1.2.2.md">1.2.2</a>: A subset either contains the first element <tp-math value="e"></tp-math> of the given set, or it doesn't. If it doesn't, the problem becomes strictly smaller: Compute all subsets of the tail of the list that represents the given set. If it does, it must result from adding <tp-math value="e"></tp-math> to a subset that doesn't contain <tp-math value="e"></tp-math>. In the end, we need to append both lists of subsets to obtain the list of all subsets.

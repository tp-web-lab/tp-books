---
math: latexmath
---

Title
: Exercise 3.69

Prompt
:
    Write a function<code>triples</code> that takes three infinite streams, <tp-math value="S"></tp-math>, <tp-math value="T"></tp-math>, and <tp-math value="U"></tp-math>, and produces the stream of triples <tp-math value="(S_i,T_j,U_k)"></tp-math> such that <tp-math value="i \leq j \leq k"></tp-math>. Use <code>triples</code> to generate the stream of all Pythagorean triples of positive integers, i.e., the triples <tp-math value="(i,j,k)"></tp-math> such that <tp-math value="i \leq j"></tp-math> and <tp-math value="i^2 + j^2 =k^2"></tp-math>.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return take(pythagorean(triples(integers_starting_from(1), integers_starting_from(1), integers_starting_from(1))), 5)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-69.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-69.solution.py mode=raw}
    ```

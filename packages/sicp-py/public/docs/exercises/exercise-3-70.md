---
math: latexmath
---

Title
: Exercise 3.70

Prompt
:
    It would be nice to be able to generate streams in which the pairs appear in some useful order, rather than in the order that results from an <em>ad hoc</em> interleaving process. We can use a technique similar to the <code>merge</code>function of exercise <a href="../3.5.2.md#ex-3.56">3.56</a>, if we define a way to say that one pair of integers is "less than" another. One way to do this is to define a "weighting function"<tp-math value="W(i,j)"></tp-math> and stipulate that <tp-math value="(i_1,j_1)"></tp-math> is less than <tp-math value="(i_2,j_2)"></tp-math> if <tp-math value="W(i_1,j_1) &lt; W(i_2,j_2)"></tp-math>. Write a function <code>merge_weighted</code> that is like <code>merge</code>, except that <code>merge_weighted</code> takes an additional argument <code>weight</code>, which is a function that computes the weight of a pair, and is used to determine the order in which elements should appear in the resulting merged stream.<tp-ref href="^note-3.5.3-4"></tp-ref> Using this, generalize <code>pairs</code> to a function <code>weighted_pairs</code> that takes two streams, together with a function that computes a weighting function, and generates the stream of pairs, ordered according to weight. Use your function to generate 
    
    <ol><li> the stream of all pairs of positive integers <tp-math value="(i,j)"></tp-math> with <tp-math value="i \leq         j"></tp-math> ordered according to the sum <tp-math value="i + j"></tp-math></li><li> the stream of all pairs of positive integers <tp-math value="(i,j)"></tp-math> with <tp-math value="i \leq         j"></tp-math>, where neither <tp-math value="i"></tp-math> nor <tp-math value="j"></tp-math> is divisible by 2, 3, or 5, and the pairs are ordered according to the sum <tp-math value="2 i + 3 j + 5 i j"></tp-math>. </li></ol>
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        first = take(weighted_pairs(integers_starting_from(1), integers_starting_from(1), lambda p: p[0] + p[1]), 10)
        second = take(weighted_pairs(stream_from(eligible()), stream_from(eligible()), lambda p: 2 * p[0] + 3 * p[1] + 5 * p[0] * p[1]), 10)
        return [first, second]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-70.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-70.solution.py mode=raw}
    ```

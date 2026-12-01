---
math: latexmath
---

Title
: Exercise 3.71

Prompt
:
    Numbers that can be expressed as the sum of two cubes in more than one way are sometimes called <em>Ramanujan numbers</em>, in honor of the mathematician Srinivasa Ramanujan.<tp-ref href="^note-3.5.3-5"></tp-ref> Ordered streams of pairs provide an elegant solution to the problem of computing these numbers. To find a number that can be written as the sum of two cubes in two different ways, we need only generate the stream of pairs of integers <tp-math value="(i,j)"></tp-math> weighted according to the sum <tp-math value="i^3 + j^3"></tp-math> (see exercise <a href="../3.5.3.md#ex-3.70">3.70</a>), then search the stream for two consecutive pairs with the same weight. Write a function to generate the Ramanujan numbers. The first such number is 1,729. What are the next five?
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        weight = lambda p: p[0] ** 3 + p[1] ** 3
        stream = weighted_pairs(integers_starting_from(1), integers_starting_from(1), weight)
        return take(repeated_weights(stream, weight, 2), 6)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-71.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-71.solution.py mode=raw}
    ```

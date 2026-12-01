---
math: latexmath
---

Title
: Exercise 3.5

Prompt
:
    <em>Monte Carlo integration</em> is a method of estimating definite integrals by means of Monte Carlo simulation. Consider computing the area of a region of space described by a predicate <tp-math value="P(x, y)"></tp-math> that is true for points <tp-math value="(x, y)"></tp-math> in the region and false for points not in the region. For example, the region contained within a circle of radius <tp-math value="3"></tp-math> centered at <tp-math value="(5, 7)"></tp-math> is described by the predicate that tests whether <tp-math value="(x-5)^2 + (y-7)^2\leq 3^2"></tp-math>. To estimate the area of the region described by such a predicate, begin by choosing a rectangle that contains the region. For example, a rectangle with diagonally opposite corners at <tp-math value="(2, 4)"></tp-math> and <tp-math value="(8, 10)"></tp-math> contains the circle above. The desired integral is the area of that portion of the rectangle that lies in the region. We can estimate the integral by picking, at random, points <tp-math value="(x, y)"></tp-math> that lie in the rectangle, and testing <tp-math value="P(x, y)"></tp-math> for each point to determine whether the point lies in the region. If we try this with many points, then the fraction of points that fall in the region should give an estimate of the proportion of the rectangle that lies in the region. Hence, multiplying this fraction by the area of the entire rectangle should produce an estimate of the integral. Implement Monte Carlo integration as a function<code>estimate_integral</code> that takes as arguments a predicate <code>P</code>, upper and lower bounds <code>x1</code>, <code>x2</code>, <code>y1</code>, and <code>y2</code> for the rectangle, and the number of trials to perform in order to produce the estimate. Your function should use the same <code>monte_carlo</code>function that was used above to estimate <tp-math value="\pi"></tp-math>. Use your <code>estimate_integral</code> to produce an estimate of <tp-math value="\pi"></tp-math> by measuring the area of a unit circle. You will find it useful to have a function that returns a number chosen at random from a given range. The following <code>random_in_range</code>function implements this in terms of the <code>math_random</code> function used in section <a href="../1.2.6.md">1.2.6</a>, which returns a nonnegative number less than 1. 
    
    ```python
    def random_in_range(low, high):
        range = high - low
        return low + math_random() * range
    ```
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    import math as _math
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        from random import Random
        math_random = Random(2026).random
        m = 200560490131
        a = 1103515245
        b = 12345
        random_init = 123456789
        rand = make_rand()
        return estimate_integral(inside_unit_circle, -1, 1, -1, 1, 50000)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-5.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-5.solution.py mode=raw}
    ```

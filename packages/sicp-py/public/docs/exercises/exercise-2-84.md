---
math: latexmath
---

Title
: Exercise 2.84

Prompt
:
    Using the <code>promote</code> operation of exercise <a href="../2.5.2.md#ex-2.83">2.83</a>, modify the <code>apply_generic</code>function so that it coerces its arguments to have the same type by the method of successive raising, as discussed in this section. You will need to devise a way to test which of two types is higher in the tower. Do this in a manner that is "compatible" with the rest of the system and will not lead to problems in adding new levels to the tower.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    from fractions import Fraction
    from math import isfinite
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return [snapshot(apply_generic('add', ('integer', 2), ('rational', Fraction(1, 2)))), snapshot(apply_generic('add', ('rational', Fraction(1, 2)), ('complex', complex(2, 3))))]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-84.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-84.solution.py mode=raw}
    ```

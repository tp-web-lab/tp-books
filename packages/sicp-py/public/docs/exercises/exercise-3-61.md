---
math: latexmath
---

Title
: Exercise 3.61

Prompt
:
    Let <tp-math value="S"></tp-math> be a power series (exercise <a href="../3.5.2.md#ex-3.59">3.59</a>) whose constant term is 1. Suppose we want to find the power series <tp-math value="1/S"></tp-math>, that is, the series <tp-math value="X"></tp-math> such that <tp-math value="S\cdot X= 1"></tp-math>. Write <tp-math value="S=1+S_R"></tp-math> where <tp-math value="S_R"></tp-math> is the part of <tp-math value="S"></tp-math> after the constant term. Then we can solve for <tp-math value="X"></tp-math> as follows: \[ \begin{array}{rll} S \cdot X &=& 1 \\ (1+S_R)\cdot X &=& 1 \\ X + S_R \cdot X &=& 1 \\ X &=& 1 - S_R \cdot X \end{array} \] In other words, <tp-math value="X"></tp-math> is the power series whose constant term is 1 and whose higher-order terms are given by the negative of <tp-math value="S_R"></tp-math> times <tp-math value="X"></tp-math>. Use this idea to write a function<code>invert_unit_series</code> that computes <tp-math value="1/S"></tp-math> for a power series <tp-math value="S"></tp-math> with constant term 1. You will need to use <code>mul_series</code> from exercise <a href="../3.5.2.md#ex-3.60">3.60</a>.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        s = trig_series('cos')
        return floats(mul_series(s, invert_unit_series(s)), 8)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-61.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-61.solution.py mode=raw}
    ```

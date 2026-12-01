---
math: latexmath
---

Title
: Exercise 3.73

Prompt
:
    We can model electrical circuits using streams to represent the values of currents or voltages at a sequence of times. For instance, suppose we have an <em>RC circuit</em> consisting of a resistor of resistance <tp-math value="R"></tp-math> and a capacitor of capacitance <tp-math value="C"></tp-math> in series. The voltage response <tp-math value="v"></tp-math> of the circuit to an injected current <tp-math value="i"></tp-math> is determined by the formula in figure <a href="../3.5.3.md#fig-3.35">3.35</a>, whose structure is shown by the accompanying signal-flow diagram. 
    
    :::: figure {id="fig-3.35"}
    ![Figure 3.35 An RC circuit and the associated signal-flow diagram.](../images/img_original/ch3-Z-G-51.svg)
    
    ::: figcaption
    Figure 3.35 An RC circuit and the associated signal-flow diagram. 
    :::
    ::::
    
     Write a function<code>RC</code> that models this circuit. <code>RC</code> should take as inputs the values of <tp-math value="R"></tp-math>, <tp-math value="C"></tp-math>, and <tp-math value="dt"></tp-math> and should return a function that takes as inputs a stream representing the current <tp-math value="i"></tp-math> and an initial value for the capacitor voltage <tp-math value="v_{0}"></tp-math> and produces as output the stream of voltages <tp-math value="v"></tp-math>. For example, you should be able to use <code>RC</code> to model an RC circuit with <tp-math value="R = 5"></tp-math> ohms, <tp-math value="C = 1"></tp-math> farad, and a 0.5-second time step by evaluating <code>RC1 = RC(5, 1, 0.5)</code>. This defines <code>RC1</code> as a function that takes a stream representing the time sequence of currents and an initial capacitor voltage and produces the output stream of voltages.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return take(RC(5, 1, 0.5)(stream_from([1] * 6), 0), 6)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-73.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-73.solution.py mode=raw}
    ```

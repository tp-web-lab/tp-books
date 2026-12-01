---
math: latexmath
---

Title
: Exercise 3.80

Prompt
:
    A <em>series RLC circuit</em> consists of a resistor, a capacitor, and an inductor connected in series, as shown in figure <a href="../3.5.4.md#fig-3.38">3.38</a>. If <tp-math value="R"></tp-math>, <tp-math value="L"></tp-math>, and <tp-math value="C"></tp-math> are the resistance, inductance, and capacitance, then the relations between voltage (<tp-math value="v"></tp-math>) and current (<tp-math value="i"></tp-math>) for the three components are described by the equations <tp-math displaystyle value="\begin{array}{lll}
          v_{R} &amp;=&amp; i_{R} R\\[9pt]
          v_{L} &amp;=&amp; L\dfrac{di_{L}}{dt}\\[11pt]
          i_{C} &amp;=&amp; C\dfrac{dv_{C}}{dt}
          \end{array}"></tp-math> and the circuit connections dictate the relations <tp-math displaystyle value="\begin{array}{lll}
          i_{R} &amp;=&amp; i_{L}=-i_{C}\\[3pt]
          v_{C} &amp;=&amp; v_{L}+v_{R}
          \end{array}"></tp-math> Combining these equations shows that the state of the circuit (summarized by <tp-math value="v_{C}"></tp-math>, the voltage across the capacitor, and <tp-math value="i_{L}"></tp-math>, the current in the inductor) is described by the pair of differential equations <tp-math displaystyle value="\begin{array}{lll}
        \dfrac{dv_{C}}{dt}  &amp;=&amp; -\dfrac{i_{L}}{C}\\[11pt]
        \dfrac {di_{L}}{dt} &amp;=&amp; \dfrac{1}{L}v_{C}-\dfrac{R}{L}i_{L}
        \end{array}"></tp-math> The signal-flow diagram representing this system of differential equations is shown in figure <a href="../3.5.4.md#fig-3.39">3.39</a>. 
    
    :::: figure {id="fig-3.39"}
    ![Figure 3.39 A signal-flow diagram for the solution to a series RLC circuit.](../images/img_original/ch3-Z-G-59.svg)
    
    ::: figcaption
    Figure 3.39 A signal-flow diagram for the solution to a series RLC circuit. 
    :::
    ::::
    
    
    
    <span id="p6"></span>Write a function<code>RLC</code> that takes as arguments the parameters <tp-math value="R"></tp-math>, <tp-math value="L"></tp-math>, and <tp-math value="C"></tp-math> of the circuit and the time increment <tp-math value="dt"></tp-math>. In a manner similar to that of the <code>RC</code>function of exercise <a href="../3.5.3.md#ex-3.73">3.73</a>, <code>RLC</code> should produce a function that takes the initial values of the state variables, <tp-math value="v_{C_{0}}"></tp-math> and <tp-math value="i_{L_{0}}"></tp-math>, and produces a pair (using <code>pair</code>) of the streams of states <tp-math value="v_{C}"></tp-math> and <tp-math value="i_{L}"></tp-math>. Using <code>RLC</code>, generate the pair of streams that models the behavior of a series RLC circuit with <tp-math value="R = 1"></tp-math> ohm, <tp-math value="C= 0.2"></tp-math> farad, <tp-math value="L = 1"></tp-math> henry, <tp-math value="dt = 0.1"></tp-math> second, and initial values <tp-math value="i_{L_{0}} = 0"></tp-math> amps and <tp-math value="v_{C_{0}} = 10"></tp-math> volts.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        voltage, current = RLC(1, 1, 0.2, 0.1)(10, 0)
        return [take(voltage, 8), take(current, 8)]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-80.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-80.solution.py mode=raw}
    ```

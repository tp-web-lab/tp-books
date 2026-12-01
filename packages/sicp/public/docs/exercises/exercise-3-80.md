---
math: latexmath
---

Title
: Exercise

Prompt
:
    A *series RLC circuit*:tp-ref:{href="!sicp-index-46929b249c14cdac" silent id="index-occ-2212"}:tp-ref:{href="!sicp-index-6292813c5bea0afe" silent id="index-occ-2213"}:tp-ref:{href="!sicp-index-3d9eefd8494d1416" silent id="index-occ-2214"} consists of a resistor, a capacitor, and an inductor connected in series, as shown in figure 3.36. If :latexmath:`R`, :latexmath:`L`, and :latexmath:`C` are the resistance, inductance, and capacitance, then the relations between voltage (:latexmath:`v`) and current (:latexmath:`i`) for the three components are described by the equations
    
    
    
    ```latexmath
    \begin{array}{lll}
    v_{R} &=& i_{R} R\\[9pt]
    v_{L} &=& L\dfrac{di_{L}}{dt}\\[11pt]
    i_{C} &=& C\dfrac{dv_{C}}{dt}
    \end{array}
    ```
    
    
    
    and the circuit connections dictate the relations
    
    
    
    ```latexmath
    \begin{array}{lll}
    i_{R} &=& i_{L}=-i_{C}\\[3pt]
    v_{C} &=& v_{L}+v_{R}
    \end{array}
    ```
    
    
    
    Combining these equations shows that the state of the circuit (summarized by :latexmath:`v_{C}`, the voltage across the capacitor, and :latexmath:`i_{L}`, the current in the inductor) is described by the pair of differential equations
    
    
    
    ```latexmath
    \begin{array}{lll}
    \dfrac{dv_{C}}{dt} &=& -\dfrac{i_{L}}{C}\\[11pt]
    \dfrac {di_{L}}{dt} &=& \dfrac{1}{L}v_{C}-\dfrac{R}{L}i_{L}
    \end{array}
    ```
    
    
    
    The signal-flow diagram representing this system of differential equations is shown in figure 3.37.
    
    Write a procedure`RLC` that takes as arguments the parameters :latexmath:`R`, :latexmath:`L`, and :latexmath:`C` of the circuit and the time increment :latexmath:`dt`. In a manner similar to that of the `RC`procedure of exercise 3.73, `RLC` should produce a procedure that takes the initial values of the state variables, :latexmath:`v_{C_{0}}` and :latexmath:`i_{L_{0}}`, and produces a pair (using `cons`) of the streams of states :latexmath:`v_{C}` and :latexmath:`i_{L}`. Using `RLC`, generate the pair of streams that models the behavior of a series RLC circuit with :latexmath:`R = 1` ohm, :latexmath:`C= 0.2` farad, :latexmath:`L = 1` henry, :latexmath:`dt = 0.1` second, and initial values :latexmath:`i_{L_{0}} = 0` amps and :latexmath:`v_{C_{0}} = 10` volts.

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.80: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.80: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-80.test.scm

Solution
:
    **TP proposed solution**
    
    Return a procedure of initial capacitor voltage and inductor current. Define dvC/dt=-iL/C and diL/dt=vC/L-R*iL/L; integrate both delayed derivative streams with their initial values. Return the pair of voltage and current streams. With the stated component values and step size, the recurrence is an explicit numerical approximation, not an exact continuous solution.
    
    ```scheme
    ::include{exercise-3-80.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((10 10 99/10) (0 1 19/10))
    ```

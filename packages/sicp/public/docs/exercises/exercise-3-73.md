---
math: latexmath
---

Title
: Exercise

Prompt
:
    We can model electrical circuits using streams to represent the values of currents or voltages at a sequence of times. For instance, suppose we have an:tp-ref:{href="!sicp-index-137d64af851441cc" silent id="index-occ-2180"}:tp-ref:{href="!sicp-index-6292813c5bea0afe" silent id="index-occ-2181"}:tp-ref:{href="!sicp-index-3d9eefd8494d1416" silent id="index-occ-2182"} *RC circuit* consisting of a resistor of resistance :latexmath:`R` and a capacitor of capacitance :latexmath:`C` in series. The voltage response :latexmath:`v` of the circuit to an injected current :latexmath:`i` is determined by the formula in figure 3.33, whose structure is shown by the accompanying signal-flow diagram.
    
    Write a procedure`RC` that models this circuit. `RC` should take as inputs the values of :latexmath:`R`, :latexmath:`C`, and :latexmath:`dt` and should return a procedure that takes as inputs a stream representing the current :latexmath:`i` and an initial value for the capacitor voltage :latexmath:`v_{0}` and produces as output the stream of voltages :latexmath:`v`. For example, you should be able to use `RC` to model an RC circuit with :latexmath:`R = 5` ohms, :latexmath:`C = 1` farad, and a 0.5-second time step by evaluating `(define RC1 (RC 5 1 0.5))`. This defines `RC1` as a procedure that takes a stream representing the time sequence of currents and an initial capacitor voltage and produces the output stream of voltages.

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.73: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.73: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-73.test.scm

Solution
:
    **TP proposed solution**
    
    Return a procedure of current-stream and initial capacitor voltage. Its voltage stream is R*i plus integral(i/C, v0, dt). In the book’s explicit Euler integrator, the capacitor contribution starts at v0 and each next value adds dt*i/C.
    
    ```scheme
    ::include{exercise-3-73.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (5 11/2 6)
    ```

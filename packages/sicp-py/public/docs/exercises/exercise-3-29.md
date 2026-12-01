---
math: latexmath
---

Title
: Exercise 3.29

Prompt
:
    Another way to construct an or-gate is as a compound digital logic device, built from and-gates and inverters. Define a function<code>or_gate</code> that accomplishes this. What is the delay time of the or-gate in terms of <code>and_gate_delay</code> and <code>inverter_delay</code>?
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    from heapq import heappush, heappop
    from itertools import count
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        values = []
        for x in (0, 1):
            for y in (0, 1):
                a = Agenda()
                u, v, out = (Wire(), Wire(), Wire())
                or_gate(a, u, v, out)
                u.set(x)
                v.set(y)
                a.propagate()
                values.append(out.signal)
        return values
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-29.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-29.solution.py mode=raw}
    ```

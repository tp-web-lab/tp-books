---
math: latexmath
---

Title
: Exercise 3.28

Prompt
:
    Define an or-gate as a primitive function box. Your <code>or_gate</code> constructor should be similar to <code>and_gate</code>.
    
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
: `exercise-3-28.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-28.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 3.30

Prompt
:
    Figure <a href="../3.3.4.md#fig-3.29">3.29</a> shows a <em>ripple-carry adder</em> formed by stringing together <tp-math value="n"></tp-math> full-adders. This is the simplest form of parallel adder for adding two <tp-math value="n"></tp-math>-bit binary numbers. The inputs <tp-math value="A_{1}"></tp-math>, <tp-math value="A_{2}"></tp-math>, <tp-math value="A_{3}"></tp-math>, …, <tp-math value="A_{n}"></tp-math> and <tp-math value="B_{1}"></tp-math>, <tp-math value="B_{2}"></tp-math>, <tp-math value="B_{3}"></tp-math>, …, <tp-math value="B_{n}"></tp-math> are the two binary numbers to be added (each <tp-math value="A_{k}"></tp-math> and <tp-math value="B_{k}"></tp-math> is a 0 or a 1). The circuit generates <tp-math value="S_{1}"></tp-math>, <tp-math value="S_{2}"></tp-math>, <tp-math value="S_{3}"></tp-math>, …, <tp-math value="S_{n}"></tp-math>, the <tp-math value="n"></tp-math> bits of the sum, and <tp-math value="C"></tp-math>, the carry from the addition. Write a function<code>ripple_carry_adder</code> that generates this circuit. The function should take as arguments three linked lists of <tp-math value="n"></tp-math> wires each—the <tp-math value="A_{k}"></tp-math>, the <tp-math value="B_{k}"></tp-math>, and the <tp-math value="S_{k}"></tp-math>—and also another wire <tp-math value="C"></tp-math>. The major drawback of the ripple-carry adder is the need to wait for the carry signals to propagate. What is the delay needed to obtain the complete output from an <tp-math value="n"></tp-math>-bit ripple-carry adder, expressed in terms of the delays for and-gates, or-gates, and inverters?
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    from heapq import heappush, heappop
    from itertools import count
    
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return [add_binary(x, y) for x, y in [(0, 0), (1, 1), (3, 5), (15, 1), (15, 15)]] + [all((add_binary(x, y) == x + y for x in range(16) for y in range(16)))]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-30.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-30.solution.py mode=raw}
    ```

---
math: latexmath
---

Title
: Exercise 3.76

Prompt
:
    Eva Lu Ator has a criticism of Louis's approach in exercise <a href="../3.5.3.md#ex-3.75">3.75</a>. The program he wrote is not modular, because it intermixes the operation of smoothing with the zero-crossing extraction. For example, the extractor should not have to be changed if Alyssa finds a better way to condition her input signal. Help Louis by writing a function<code>smooth</code> that takes a stream as input and produces a stream in which each element is the average of two successive input stream elements. Then use <code>smooth</code> as a component to implement the zero-crossing detector in a more modular style.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return take(zero_crossings(smooth(stream_from(SAMPLES))), len(SAMPLES))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-76.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-76.solution.py mode=raw}
    ```

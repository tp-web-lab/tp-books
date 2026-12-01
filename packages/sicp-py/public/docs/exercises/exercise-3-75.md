---
math: latexmath
---

Title
: Exercise 3.75

Prompt
:
    Unfortunately, Alyssa's zero-crossing detector in exercise <a href="../3.5.3.md#ex-3.74">3.74</a> proves to be insufficient, because the noisy signal from the sensor leads to spurious zero crossings. Lem E. Tweakit, a hardware specialist, suggests that Alyssa smooth the signal to filter out the noise before extracting the zero crossings. Alyssa takes his advice and decides to extract the zero crossings from the signal constructed by averaging each value of the sense data with the previous value. She explains the problem to her assistant, Louis Reasoner, who attempts to implement the idea, altering Alyssa's program as follows: 
    
    ```python
    def make_zero_crossings(input_stream, last_value):
        avpt = (head(input_stream) + last_value) / 2
        return pair(sign_change_detector(avpt, last_value),
                    lambda: make_zero_crossings(stream_tail(input_stream),
                                                avpt))
    ```
    
     This does not correctly implement Alyssa's plan. Find the bug that Louis has installed and fix it without changing the structure of the program. (Hint: You will need to increase the number of arguments to <code>make_zero_crossings</code>.)
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return take(make_zero_crossings(stream_from(SAMPLES)), len(SAMPLES))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-75.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-75.solution.py mode=raw}
    ```

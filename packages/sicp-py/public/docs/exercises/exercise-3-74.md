---
math: latexmath
---

Title
: Exercise 3.74

Prompt
:
    Alyssa P. Hacker is designing a system to process signals coming from physical sensors. One important feature she wishes to produce is a signal that describes the <em>zero crossings</em> of the input signal. That is, the resulting signal should be <tp-math value="+1"></tp-math> whenever the input signal changes from negative to positive, <tp-math value="-1"></tp-math> whenever the input signal changes from positive to negative, and 0 otherwise. (Assume that the sign of a 0 input is positive.) For example, a typical input signal with its associated zero-crossing signal would be 
    
    ```text
    ... 1  2  1.5  1  0.5  -0.1  -2  -3  -2  -0.5  0.2  3  4 ...
    ...  0  0    0  0    0     -1  0   0   0     0    1  0  0 ...
    ```
    
     In Alyssa's system, the signal from the sensor is represented as a stream <code>sense_data</code> and the stream <code>zero_crossings</code> is the corresponding stream of zero crossings. Alyssa first writes a function<code>sign_change_detector</code> that takes two values as arguments and compares the signs of the values to produce an appropriate <tp-math value="0"></tp-math>, <tp-math value="1"></tp-math>, or <tp-math value="-1"></tp-math>. She then constructs her zero-crossing stream as follows: 
    
    ```python
    def make_zero_crossings(input_stream, last_value):
        return pair(sign_change_detector(head(input_stream), last_value),
                    lambda: make_zero_crossings(stream_tail(input_stream),
                                                head(input_stream)))
    
    zero_crossings = make_zero_crossings(sense_data, 0)
    ```
    
     Alyssa's boss, Eva Lu Ator, walks by and suggests that this program is approximately equivalent to the following one, which uses the function <code>stream_map_2</code> from exercise <a href="../3.5.1.md#ex-3.50">3.50</a>: 
    
    ```python
    zero_crossings = stream_map_2(sign_change_detector,
                                  sense_data,
                                  expression)
    ```
    
     Complete the program by supplying the indicated <code>expression</code>.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return take(zero_crossings(stream_from(SAMPLES)), len(SAMPLES))
    ```

Query
: `run_exercise()`

Feedback
: `exercise-3-74.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-3-74.solution.py mode=raw}
    ```

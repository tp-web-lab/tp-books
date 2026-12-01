---
math: latexmath
---

Title
: Exercise 2.52

Prompt
:
    Make changes to the square limit of <code>wave</code> shown in figure <a href="../2.2.4.md#fig-2.9">2.9</a> by working at each of the levels described above. In particular: 
    
    <ol><li> Add some segments to the primitive <code>wave</code> painter of exercise <a href="../2.2.4.md#ex-2.49">2.49</a> (to add a smile, for example). </li><li> Change the pattern constructed by <code>corner_split</code> (for example, by using only one copy of the <code>up_split</code> and <code>right_split</code> images instead of two). </li><li> Modify the version of <code>square_limit</code> that uses <code>square_of_four</code> so as to assemble the corners in a different pattern. (For example, you might make the big Mr. Rogers look outward from each corner of the square.) </li></ol>
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return [len(wave(unit_frame)), len(smiling_wave(unit_frame)), len(corner_split(smiling_wave, 2)(unit_frame)), len(square_limit(smiling_wave, 2)(unit_frame))]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-52.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-52.solution.py mode=raw}
    ```

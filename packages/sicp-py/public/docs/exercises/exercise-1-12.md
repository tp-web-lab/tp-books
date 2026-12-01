---
math: latexmath
---

Title
: Exercise 1.12

Prompt
:
    The following pattern of numbers is called <em>Pascal's triangle</em>. <tp-math displaystyle value="
          {
          \begin{array}{rrrrcrrrr}
          &amp;   &amp;   &amp;   &amp; 1 &amp;   &amp;   &amp;   &amp;     \\
          &amp;   &amp;   &amp;1  &amp;   &amp;1  &amp;   &amp;   &amp;     \\
          &amp;   &amp;1  &amp;   &amp; 2 &amp;   &amp;1  &amp;   &amp;     \\
          &amp;1  &amp;   &amp;3  &amp;   &amp;3  &amp;   &amp;1  &amp;     \\
          1  &amp;   &amp; 4 &amp;   &amp; 6 &amp;   &amp; 4 &amp;   &amp; 1   \\
          &amp;   &amp;   &amp;   &amp; \ldots &amp; &amp; &amp; &amp; 
          \end{array}}
          "></tp-math> The numbers at the edge of the triangle are all 1, and each number inside the triangle is the sum of the two numbers above it.<tp-ref href="^note-1.2.2-4"></tp-ref> Write a function that computes elements of Pascal's triangle by means of a recursive process.
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        return pascal_triangle(5, 4)
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-12.test.py`

Solution
:
    **SICPy proposed solution**

    ```python
    ::include{exercise-1-12.solution.py mode=raw}
    ```

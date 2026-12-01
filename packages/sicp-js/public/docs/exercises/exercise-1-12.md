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

Program
:
    ```javascript
    function run_exercise() {
      throw new Error("Implement this exercise");
    }
    ```

Query
: `run_exercise()`

Feedback
: `exercise-1-12.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-1-12.solution.js mode=raw}
    ```

    Assuming that we count the rows of the triangle from the top starting at 1 and the numbers in each row using indices from left to right starting at 1, the following function computes the number in the triangle in a given row at a given index. 
    
    <span id="example-1.2.2-7"></span>
    
    
    
    ```javascript
    function pascal_triangle(row, index) {
        return index > row
               ? false
               : index === 1 || index===row
                 ? 1
                 : pascal_triangle(row - 1, index - 1)
    	       +
    	       pascal_triangle(row - 1, index);
    }
    ```

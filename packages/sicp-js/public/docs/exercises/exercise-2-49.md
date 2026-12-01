---
math: latexmath
---

Title
: Exercise 2.49

Prompt
:
    Use <code>segments_to_painter</code> to define the following primitive painters: 
    
    <ol><li> The painter that draws the outline of the designated frame. </li><li> The painter that draws an "X" by connecting opposite corners of the frame. </li><li> The painter that draws a diamond shape by connecting the midpoints of the sides of the frame. </li><li> The <code>wave</code> painter. </li></ol>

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
: `exercise-2-49.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-49.solution.js mode=raw}
    ```

    <ol><li> The painter that draws the outline of the designated frame. 
    
    <span id="example-2.2.4-23"></span>
    
    
    
    ```javascript
    const outline_start_1 = make_vect(0, 0);
    const outline_end_1 = make_vect(1, 0);
    const outline_segment_1 = make_segment(outline_start_1, 
                                           outline_end_1);
    const outline_start_2 = make_vect(1, 0);
    const outline_end_2 = make_vect(1, 1);
    const outline_segment_2 = make_segment(outline_start_2, 
                                           outline_end_2);
    const outline_start_3 = make_vect(1, 1);
    const outline_end_3 = make_vect(0, 1);
    const outline_segment_3 = make_segment(outline_start_3, 
                                           outline_end_3);
    const outline_start_4 = make_vect(0, 1);
    const outline_end_4 = make_vect(0, 0);
    const outline_segment_4 = make_segment(outline_start_4, 
                                           outline_end_4);
    const outline_painter = segments_to_painter(
                                  list(outline_segment_1, 
                                       outline_segment_2,
                                       outline_segment_3,
                                       outline_segment_4));
    ```
    
    </li><li> The painter that draws an "X" by connecting opposite corners of the frame. 
    
    <span id="example-2.2.4-24"></span>
    
    
    
    ```javascript
    const x_start_1 = make_vect(0, 0);
    const x_end_1 = make_vect(1, 1);
    const x_segment_1 = make_segment(x_start_1, 
                                     x_end_1);
    const x_start_2 = make_vect(1, 0);
    const x_end_2 = make_vect(0, 1);
    const x_segment_2 = make_segment(x_start_2, 
                                     x_end_2);
    const x_painter = segments_to_painter(
                                  list(x_segment_1, 
                                       x_segment_2));
    ```
    
    </li><li> The painter that draws a diamond shape by connecting the midpoints of the sides of the frame. 
    
    <span id="example-2.2.4-25"></span>
    
    
    
    ```javascript
    const diamond_start_1 = make_vect(0.5, 0);
    const diamond_end_1 = make_vect(1, 0.5);
    const diamond_segment_1 = make_segment(diamond_start_1, 
                                           diamond_end_1);
    const diamond_start_2 = make_vect(1, 0.5);
    const diamond_end_2 = make_vect(0.5, 1);
    const diamond_segment_2 = make_segment(diamond_start_2, 
                                           diamond_end_2);
    const diamond_start_3 = make_vect(0.5, 1);
    const diamond_end_3 = make_vect(0, 0.5);
    const diamond_segment_3 = make_segment(diamond_start_3, 
                                           diamond_end_3);
    const diamond_start_4 = make_vect(0, 0.5);
    const diamond_end_4 = make_vect(0.5, 0);
    const diamond_segment_4 = make_segment(diamond_start_4, 
                                           diamond_end_4);
    const diamond_painter = segments_to_painter(
                                  list(diamond_segment_1, 
                                       diamond_segment_2,
                                       diamond_segment_3,
                                       diamond_segment_4));
    ```
    
    </li></ol>

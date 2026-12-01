---
math: latexmath
---

Title
: Exercise 2.3

Prompt
:
    Implement a representation for rectangles in a plane. (Hint: You may want to make use of exercise <a href="../2.1.2.md#ex-2.2">2.2</a>.) In terms of your constructors and selectors, create functions that compute the perimeter and the area of a given rectangle. Now implement a different representation for rectangles. Can you design your system with suitable abstraction barriers, so that the same perimeter and area functions will work using either representation?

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
: `exercise-2-3.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-3.solution.js mode=raw}
    ```

    First implementation: 
    
    <span id="example-2.1.2-4"></span>
    
    
    
    ```javascript
    function make_point(x, y){
        return pair(x, y);
    }
    function x_point(x){
        return head(x);
    }
    function y_point(x){
        return tail(x);
    }
    
    function make_rect(bottom_left, top_right){
        return pair(bottom_left, top_right);
    }
    
    function top_right(rect){
        return tail(rect);
    }
    
    function bottom_right(rect){
        return make_point(x_point(tail(rect)),
                          y_point(head(rect)));
    }
    
    function top_left(rect){
        return make_point(x_point(head(rect)),
                          y_point(tail(rect)));
    }
      
    function bottom_left(rect){
        return head(rect);
    }
      
    function abs(x){
        return x < 0 ? - x : x;
    }
    
    function width_rect(rect){
        return abs(x_point(bottom_left(rect)) - 
                   x_point(bottom_right(rect)));
    }
    
    function height_rect(rect){
        return abs (y_point(bottom_left(rect)) - 
                    y_point(top_left(rect)));
    }
    
    function area_rect(rect){
      return width_rect(rect) * height_rect(rect);
    }
    
    function perimeter_rect(rect){
      return 2 * (width_rect(rect) + height_rect(rect));
    }
    ```
    
     Second implementation: 
    
    <span id="example-2.1.2-5"></span>
    
    
    
    ```javascript
    function make_point(x, y){
        return pair(x, y);
    }
    
    function make_rect(bottom_left, width, height){
        return pair(bottom_left, pair(width, height));
    }
    
    function height_rect(rect){
        return tail(tail(rect));
    }
    
    function width_rect(rect){
      return head(tail(rect));
    }
    
    function area_rect(rect){
      return width_rect(rect) * height_rect(rect);
    }
    
    function perimeter_rect(rect){
      return 2 * (width_rect(rect) + height_rect(rect));
    }
    ```

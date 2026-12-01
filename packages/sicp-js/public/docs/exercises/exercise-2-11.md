---
math: latexmath
---

Title
: Exercise 2.11

Prompt
:
    In passing, Ben also cryptically comments: "By testing the signs of the endpoints of the intervals, it is possible to break <code>mul_interval</code> into nine cases, only one of which requires more than two multiplications." Rewrite this function using Ben's suggestion.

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
: `exercise-2-11.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-11.solution.js mode=raw}
    ```

    <span id="example-2.1.4-8"></span>
    
    
    
    ```javascript
    function p(n) {
        return n >= 0;
    }
    function n(n) {
        return ! p(n);
    }
    function the_trouble_maker(xl, xu, yl, yu) {
        const p1 = xl * yl;
        const p2 = xl * yu;
        const p3 = xu * yl;
        const p4 = xu * yu;
        return make_interval(math_min(p1, p2, p3, p4),
                      math_max(p1, p2, p3, p4));
    }
    function mul_interval(x, y) {  
        const xl = lower_bound(x);
        const xu = upper_bound(x);
        const yl = lower_bound(y);
        const yu = upper_bound(y);
        return p(xl) && p(xu) && p(yl) && p(yu)  
               ? make_interval(xl * yl, xu * yu)
               : p(xl) && p(xu) && n(yl) && p(yu)  
               ? make_interval(xu * yl, xu * yu)
               : p(xl) && p(xu) && n(yl) && n(yu)  
               ? make_interval(xu * yl, xl * yu)
               : n(xl) && p(xu) && p(yl) && p(yu)  
               ? make_interval(xl * yu, xu * yu)
               : n(xl) && p(xu) && n(yl) && n(yu)  
               ? make_interval(xu * yl, xl * yl)
               : n(xl) && n(xu) && p(yl) && p(yu)  
               ? make_interval(xl * yu, xu * yl)
               : n(xl) && n(xu) && n(yl) && p(yu)  
               ? make_interval(xl * yu, xl * yl)
               : n(xl) && n(xu) && n(yl) && n(yu)  
               ? make_interval(xu * yu, xl * yl)
               : n(xl) && p(xu) && n(yl) && p(yu)  
               ? the_trouble_maker(xl, xu, yl, yu)
               : error("lower larger than upper");
    }
    ```

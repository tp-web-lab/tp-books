---
math: latexmath
---

Title
: Exercise 3.35

Prompt
:
    Ben Bitdiddle tells Louis that one way to avoid the trouble in exercise <a href="../3.3.5.md#ex-3.34">3.34</a> is to define a squarer as a new primitive constraint. Fill in the missing portions in Ben's outline for a function to implement such a constraint: 
    
    <p></p><p>function squarer(a, b) {</p><p>    function process_new_value() {</p><p>        if (has_value(b)) {</p><p>            if (get_value(b) &lt; 0) {</p><p>                error(get_value(b), &quot;square less than 0 -- squarer&quot;);</p><p>            } else {</p><p>                <tp-math value="alternative_1"></tp-math></p><p>            }</p><p>        } else {</p><p>            <tp-math value="alternative_2"></tp-math></p><p>        }</p><p>    }</p><p>    function process_forget_value() {</p><p>        <tp-math value="body_1"></tp-math></p><p>    }</p><p>    function me(request) {</p><p>        <tp-math value="body_2"></tp-math></p><p>    }</p><p>    <tp-math value="statements"></tp-math></p><p>    return me;</p><p>}</p>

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
: `exercise-3-35.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-3-35.solution.js mode=raw}
    ```

    <span id="example-3.3.5-18"></span>
    
    
    
    ```javascript
    // Solution provided by GitHub user KrNor,
    // assuming that math_sqrt can be used
    function squarer(a, b) {
        function process_new_value() {
            if (has_value(b)) {
                if (get_value(b) < 0) {
                    error(get_value(b), "square less than 0 -- squarer");
                } else {
                    set_value(a, math_sqrt(get_value(b)), me);
                }
            } else {
                if (has_value(a)) {
                    set_value(b, get_value(a) * get_value(a), me);
                }
            }
        }
        function process_forget_value() {
            forget_value(a, me);
            forget_value(b, me);
            process_new_value();
        }
        function me(request) {
            if (request === "I have a value.") {
                process_new_value();
            } else if (request === "I lost my value.") {
                process_forget_value();
            } else {
                error(request, "unknown request -- squarer");
            }
        }
        connect(a, me);
        connect(b, me);
        return me;
    }
    ```

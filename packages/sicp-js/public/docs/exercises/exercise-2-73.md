---
math: latexmath
---

Title
: Exercise 2.73

Prompt
:
    Section <a href="../2.3.2.md">2.3.2</a> described a program that performs symbolic differentiation: 
    
    <span id="example-2.4.3-6"></span>
    
    
    
    ```javascript
    function deriv(exp, variable) {
        return is_number(exp)
               ? 0
               : is_variable(exp)
               ? is_same_variable(exp, variable) ? 1 : 0
               : is_sum(exp)
               ? make_sum(deriv(addend(exp), variable), 
                          deriv(augend(exp), variable))
               : is_product(exp)
               ? make_sum(make_product(multiplier(exp), 
                                       deriv(multiplicand(exp), variable)),
                          make_product(deriv(multiplier(exp), variable), 
                                       multiplicand(exp)))
               // more rules can be added here
               : error(exp, "unknown expression type -- deriv");
    }
    ```
    
    
    
    <span id="example-2.4.3-7"></span>
    
    
    
    ```javascript
    deriv(list("*", list("*", "x", "y"), list("+", "x", 4)), "x");
    ```
    
    
    
    ```text
    list("+", list("*", list("*", x, y), list("+", 1, 0)),
              list("*", list("+", list("*", x, 0), list("*", 1, y)),
                        list("+",  x, 4)))
    ```
    
     We can regard this program as performing a dispatch on the type of the expression to be differentiated. In this situation the "type tag" of the datum is the algebraic operator symbol (such as <tp-math value="&quot;+&quot;"></tp-math>) and the operation being performed is <code>deriv</code>. We can transform this program into data-directed style by rewriting the basic derivative function as 
    
    <span id="example-2.4.3-8"></span>
    
    
    
    ```javascript
    function deriv(exp, variable) {
        return is_number(exp)
               ? 0
               : is_variable(exp)
               ? is_same_variable(exp, variable) ? 1 : 0
               : get("deriv", operator(exp))(operands(exp), variable);
    }
    function operator(exp) { return head(exp); }
    
    function operands(exp) { return tail(exp); }
    ```
    
    
    
    <ol><li> Explain what was done above. Why can't we assimilate the predicates <code>is_number</code> and <code>is_variable</code> into the data-directed dispatch? </li><li> Write the functions for derivatives of sums and products, and the auxiliary code required to install them in the table used by the program above. </li><li> Choose any additional differentiation rule that you like, such as the one for exponents (exercise <a href="../2.3.2.md#ex-2.56">2.56</a>), and install it in this data-directed system. </li><li> In this simple algebraic manipulator the type of an expression is the algebraic operator that binds it together. Suppose, however, we indexed the functions in the opposite way, so that the dispatch line in <code>deriv</code> looked like 
    
    <span id="example-2.4.3-9"></span>
    
    
    
    ```javascript
    get(operator(exp), "deriv")(operands(exp), variable);
    ```
    
     What corresponding changes to the derivative system are required? </li></ol>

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
: `exercise-2-73.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-73.solution.js mode=raw}
    ```

    <ol><li><em>Explain what was done above. Why can't we assimilate the predicates <code>is_number</code> and <code>is_same_variable</code> into the data-directed dispatch?</em> The operator symbols come very handy as "type" keys in the operator table. For numbers and variables, there aren't such obvious keys, although we could introduce names for those types of expressions, as well, if we change the way expressions are represented as lists. </li><li><em>Write the functions for derivatives of sums and products, and the auxiliary code required to install them in the table used by the program above.</em>
    
    <span id="example-2.4.3-10"></span>
    
    
    
    ```javascript
    function deriv_sum(operands, variable) {		
        return make_sum(deriv(addend(operands), variable),
                        deriv(augend(operands), variable));
    }
    function deriv_product(operands, variable) {
        return make_sum(make_product(multiplier(operands),
                            deriv(multiplicand(operands),
                                  variable)),
                        make_product(deriv(multiplier(
                                                 operands),
                                           variable),
                            multiplicand(operands)));
    }
    function install_deriv() {
        put("deriv", "+", deriv_sum);
        put("deriv", "*", deriv_product);
        return "done";
    }
    install_deriv();
    ```
    
    </li><li><em> Choose any additional differentiation rule that you like, such as the one for exponents (exercise <a href="../2.3.2.md#ex-2.56">2.56</a>), and install it in this data-directed system. </em>
    
    <span id="example-2.4.3-11"></span>
    
    
    
    ```javascript
    function deriv_exponentiation(operands, variable) {		
        const bas = base(operands);
        const exp = exponent(operands);
        return make_product(exp,
                   make_product(make_exponentiation(bas, make_sum(exp, -1)),
    	                    deriv(bas, variable)));
    }
    function install_exponentiation_extension() {
        put("deriv", "**", deriv_exponentiation);
        return "done";
    }
    install_exponentiation_extension();
    ```
    
    </li><li><em> In this simple algebraic manipulator the type of an expression is the algebraic operator that binds it together. Suppose, however, we indexed the functions in the opposite way, so that the dispatch line in <code>deriv</code> looked like 
    
    <span id="example-2.4.3-12"></span>
    
    
    
    ```javascript
    get(operator(exp), "deriv")(operands(exp), variable);
    ```
    
     What corresponding changes to the derivative system are required? </em> We would need to change the order of arguments in the installation procedure for the differentiation library: 
    
    <span id="example-2.4.3-13"></span>
    
    
    
    ```javascript
    put("+", "deriv", deriv_sum);
    put("*", "deriv", deriv_product);
    put("**", "deriv", deriv_exponentiation);
    ```
    
    </li></ol>

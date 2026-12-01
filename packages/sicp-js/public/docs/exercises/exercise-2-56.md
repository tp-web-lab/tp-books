---
math: latexmath
---

Title
: Exercise 2.56

Prompt
:
    Show how to extend the basic differentiator to handle more kinds of expressions. For instance, implement the differentiation rule <tp-math displaystyle value="
          \begin{array}{lll}
          \dfrac {d(u^{n})}{dx} &amp; = &amp; nu^{n-1}\left( \dfrac{du}{dx}\right)
          \end{array}
          "></tp-math> by adding a new clause to the <code>deriv</code> program and defining appropriate functions<code>is_exp</code>,<code>base</code>, <code>exponent</code>, and <code>make_exp</code>. (You may use the string <code>&quot;**&quot;</code> to denote exponentiation.) Build in the rules that anything raised to the power 0 is 1 and anything raised to the power 1 is the thing itself.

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
: `exercise-2-56.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-56.solution.js mode=raw}
    ```

    <span id="example-2.3.2-20"></span>
    
    
    
    ```javascript
    function base(e) {
        return head(tail(e));
    }
    function exponent(e) {
        return head(tail(tail(e)));
    }
    function make_exp(base, exp) {
        return number_equal(exp, 0)
               ? 1
               : number_equal(exp, 1)
                 ? base
                 : list("**", base, exp);
    }
    function is_exp(x) {
        return is_pair(x) && head(x) === "**";
    }
    function deriv(exp, variable) {
        return is_number(exp)
               ? 0
               : is_variable(exp)
                 ? (is_same_variable(exp, variable) ? 1 : 0)
                 : is_sum(exp)
                   ? make_sum(deriv(addend(exp), variable),
                              deriv(augend(exp), variable))
                   : is_product(exp)
                     ? make_sum(make_product(multiplier(exp),
                                    deriv(multiplicand(exp),
                                          variable)),
                                make_product(deriv(multiplier(exp),
                                                   variable),
                                    multiplicand(exp)))
                     : is_exp(exp)
                       ? make_product(make_product(exponent(exp),
                                          make_exp(
                                              base(exp),
                                              exponent(exp) - 1)),
    			          deriv(base(exp), variable))
                       : error(exp, "unknown expression type -- deriv");
    }
    ```

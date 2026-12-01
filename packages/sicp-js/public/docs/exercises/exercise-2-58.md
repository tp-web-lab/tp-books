---
math: latexmath
---

Title
: Exercise 2.58

Prompt
:
    Suppose we want to modify the differentiation program so that it works with ordinary mathematical notation, in which <code>&quot;+&quot;</code> and <code>&quot;*&quot;</code> are infix rather than prefix operators. Since the differentiation program is defined in terms of abstract data, we can modify it to work with different representations of expressions solely by changing the predicates, selectors, and constructors that define the representation of the algebraic expressions on which the differentiator is to operate. 
    
    <ol><li> Show how to do this in order to differentiate algebraic expressions presented in infix form, as in this example: 
    
    <span id="example-2.3.2-23"></span>
    
    
    
    ```javascript
    list("x", "+", list(3, "*", list("x", "+", list("y", "+", 2))))
    ```
    
     To simplify the task, assume that <code>&quot;+&quot;</code> and <code>&quot;*&quot;</code> always take two arguments and that expressions are fully parenthesized. </li><li> The problem becomes substantially harder if we allow a notation closer to ordinary infix notation, which omits unnecessary parentheses and assumes that multiplication has higher precedence than addition, as in this example: 
    
    <span id="example-2.3.2-24"></span>
    
    
    
    ```javascript
    list("x", "+", 3, "*", list("x", "+", "y", "+", 2))
    ```
    
     Can you design appropriate predicates, selectors, and constructors for this notation such that our derivative program still works? </li></ol>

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
: `exercise-2-58.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-58.solution.js mode=raw}
    ```

    <ol><li>
    
    <span id="example-2.3.2-25"></span>
    
    
    
    ```javascript
    function make_sum(a1, a2) {
        return number_equal(a1, 0)
               ? a2
               : number_equal(a2, 0)
                 ?  a1
                 : is_number(a1) && is_number(a2)
                   ? a1 + a2
                   : list(a1, "+", a2);
    }
    function is_sum(x) {
        return is_pair(x) && head(tail(x)) === "+";
    }
    function addend(s) {
        return head(s);
    }
    function augend(s) {
        return head(tail(tail(s)));
    }
    function make_product(m1, m2) {
        return number_equal(m1, 0) || number_equal(m2, 0)
               ?  0
               : number_equal(m1, 1)
                 ? m2
                 : number_equal(m2, 1)
                   ?  m1
                   : is_number(m1) && is_number(m2)
                     ? m1 * m2
                     : list(m1, "*", m2);
    }
    function is_product(x) {
        return is_pair(x) && head(tail(x)) === "*";
    }
    function multiplier(s) {
        return head(s);
    }
    function multiplicand(s) {
        return head(tail(tail(s)));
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
                             make_product(deriv(multiplier(
                                                        exp),
                                                variable),
                                          multiplicand(exp)))
                  : error(exp, "unknown expression type -- deriv");
    }
    ```
    
    </li><li>
    
    <span id="example-2.3.2-26"></span>
    
    
    
    ```javascript
    function items_before_first(op, s) {
        return is_string(head(s)) && head(s) === op
               ? null
               : pair(head(s),
                      items_before_first(op, tail(s)));
    }
    function items_after_first(op, s) {
        return is_string(head(s)) && head(s) === op
               ? tail(s)
               : items_after_first(op, tail(s));
    }
    function simplify_unary_list(s) {
        return is_pair(s) && is_null(tail(s))
               ? head(s)
               : s;
    }
    function contains_plus(s) {
        return is_null(s)
               ? false
               : is_string(head(s)) && head(s) === "+"
                 ? true
                 : contains_plus(tail(s));
    }
    function make_sum(a1, a2) {
        return number_equal(a1, 0)
               ? a2
               : number_equal(a2, 0)
                 ?  a1
                 : is_number(a1) && is_number(a2)
                   ? a1 + a2
                   : list(a1, "+", a2);
    }
    // a sequence of terms and operators is a sum
    // if and only if at least one + operator occurs
    function is_sum(x) {
        return is_pair(x) && contains_plus(x);
    }
    function addend(s) {
        return simplify_unary_list(items_before_first("+", s));
    }
    function augend(s) {
        return simplify_unary_list(items_after_first("+", s));
    }
    function make_product(m1, m2) {
        return number_equal(m1, 0) || number_equal(m2, 0)
               ?  0
               : number_equal(m1, 1)
                 ? m2
                 : number_equal(m2, 1)
                   ?  m1
                   : is_number(m1) && is_number(m2)
                     ? m1 * m2
                     : list(m1, "*", m2);
    }
    // a sequence of terms and operators is a product
    // if and only if no + operator occurs
    function is_product(x) {
        return is_pair(x) && ! contains_plus(x);
    }
    function multiplier(s) {
        return simplify_unary_list(items_before_first("*", s));
    }
    function multiplicand(s) {
        return simplify_unary_list(items_after_first("*", s));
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
                  : error(exp, "unknown expression type -- deriv");
    }
    ```
    
    </li></ol>

---
math: latexmath
---

Title
: Exercise

Prompt
:
    Section 2.3.2 described a program that performs:tp-ref:{href="!sicp-index-65b1283e508d169b" silent id="index-occ-1336"}:tp-ref:{href="!sicp-index-49c7d2bf672b8e6b" silent id="index-occ-1337"} symbolic differentiation:
    
    ```scheme
    (define (deriv exp var)
      (cond ((number? exp) 0)
            ((variable? exp) (if (same-variable? exp var) 1 0))
            ((sum? exp)
              (make-sum (deriv (addend exp) var)
                        (deriv (augend exp) var)))
            ((product? exp)
              (make-sum
                (make-product (multiplier exp)
                              (deriv (multiplicand exp) var))
                (make-product (deriv (multiplier exp) var)
                              (multiplicand exp))))
            ;; more rules can be added here
            (else (error "unknown expression type -- DERIV" exp))))
    ```
    
    ::: tp-scheme {mode="simple" id="example-058" title="Example 58" filename="example-058.scm" src="examples/example-058.scm" tracer query="(deriv '(* (* x y) (+ x 4)) 'x)"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    (+ (* (* x y) (+ 1 0))
    (* (+ (* x 0) (* 1 y))
    (+  x 4)))
    ```
    
    </details>
    
    We can regard this program as performing a dispatch on the type of the expression to be differentiated. In this situation the "type tag" of the datum is the algebraic operator symbol (such as *+*) and the operation being performed is `deriv`. We can transform this program into data-directed style by rewriting the basic derivative procedure as:tp-ref:{href="!sicp-index-9ef18de4f735da0f" silent id="index-occ-1338"}
    
    ```scheme
    (define (deriv exp var)
      (cond ((number? exp) 0)
            ((variable? exp) (if (same-variable? exp var) 1 0))
            (else ((get 'deriv (operator exp)) (operands exp)
                                               var))))
    
    (define (operator exp) (car exp))
    
    (define (operands exp) (cdr exp))
    ```
    
    a. Explain what was done above. Why can't we assimilate the predicates `number?` and `variable?` into the data-directed dispatch?
    b. Write the procedures for derivatives of sums and products, and the auxiliary code required to install them in the table used by the program above.
    c. Choose any additional differentiation rule that you like, such as the one for exponents (exercise 2.56), and install it in this data-directed system.
    d. In this simple algebraic manipulator the type of an expression is the algebraic operator that binds it together. Suppose, however, we indexed the procedures in the opposite way, so that the dispatch line in `deriv` looked like
    
    ```scheme
    ((get (operator exp) 'deriv) (operands exp) var)
    ```
    
    What corresponding changes to the derivative system are required?

Context
: [Original page](../14-2-4-multiple-representations-for-abstract-data.md)

Program
:
    ```scheme
    ; Exercise 2.73: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (deriv exp var)
    ;   (cond ((number? exp) 0)
    ;         ((variable? exp) (if (same-variable? exp var) 1 0))
    ;         ((sum? exp)
    ;           (make-sum (deriv (addend exp) var)
    ;                     (deriv (augend exp) var)))
    ;         ((product? exp)
    ;           (make-sum
    ;             (make-product (multiplier exp)
    ;                           (deriv (multiplicand exp) var))
    ;             (make-product (deriv (multiplier exp) var)
    ;                           (multiplicand exp))))
    ;         ;; more rules can be added here
    ;         (else (error "unknown expression type -- DERIV" exp))))
    ;
    ; (define (deriv exp var)
    ;   (cond ((number? exp) 0)
    ;         ((variable? exp) (if (same-variable? exp var) 1 0))
    ;         (else ((get 'deriv (operator exp)) (operands exp)
    ;                                            var))))
    ; 
    ; (define (operator exp) (car exp))
    ; 
    ; (define (operands exp) (cdr exp))
    ;
    ; ((get (operator exp) 'deriv) (operands exp) var)
    
    (define (run-exercise)
      (error "Exercise 2.73: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-73.test.scm

Solution
:
    **TP proposed solution**
    
    Numbers and variables have no compound operator tag, so handle them before dispatching on car. Install derivative methods for +, * and ** keyed by their operator symbols; each receives operands and the differentiation variable. Methods use the abstract constructors. Reversing the get key order is valid only if every corresponding put uses the same reversed order.
    
    ```scheme
    ::include{exercise-2-73.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (* 3 (** (+ x 1) 2))
    ```

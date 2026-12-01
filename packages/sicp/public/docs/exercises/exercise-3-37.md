---
math: latexmath
---

Title
: Exercise

Prompt
:
    The `celsius-fahrenheit-converter`procedure is cumbersome when compared with a more expression-oriented style of definition, such as:tp-ref:{href="!sicp-index-9d42f9a93fff8e24" silent id="index-occ-1931"}
    
    ```scheme
    (define (celsius-fahrenheit-converter x)
      (c+ (c* (c/ (cv 9) (cv 5))
              x)
          (cv 32)))
    
    (define C (make-connector))
    (define F (celsius-fahrenheit-converter C))
    ```
    
    Here `c+`,`c*`, etc. are the "constraint" versions of the arithmetic operations. For example, `c+` takes two connectors as arguments and returns a connector that is related to these by an adder constraint:
    
    ```scheme
    (define (c+ x y)
      (let ((z (make-connector)))
        (adder x y z)
        z))
    ```
    
    Define analogous procedures`c-`,`c*`,`c/`, and `cv` (constant value) that enable us to define compound constraints as in the converter example above.:tp-ref:{href="^3-34"}

Context
: [Original page](../19-3-3-modeling-with-mutable-data.md)

Program
:
    ```scheme
    ; Exercise 3.37: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (celsius-fahrenheit-converter x)
    ;   (c+ (c* (c/ (cv 9) (cv 5))
    ;           x)
    ;       (cv 32)))
    ; 
    ; (define C (make-connector))
    ; (define F (celsius-fahrenheit-converter C))
    ;
    ; (define (c+ x y)
    ;   (let ((z (make-connector)))
    ;     (adder x y z)
    ;     z))
    
    (define (run-exercise)
      (error "Exercise 3.37: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-37.test.scm

Solution
:
    **TP proposed solution**
    
    Each expression constructor allocates a result connector, installs a primitive constraint and returns the connector. c+ installs adder(x,y,z); c- installs adder(z,y,x); c* installs multiplier(x,y,z); c/ installs multiplier(z,y,x). cv creates a connector with a constant. The expression then builds the same reversible network.
    
    ```scheme
    ::include{exercise-3-37.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    100
    ```

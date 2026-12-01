(load-project "/reference.scm")

; Exercise 5.3: write your solution here.
; Complete run-exercise with a test of your procedures, or replace the query.
; Source excerpts from the exercise (comments, not expected-output code):
; (define (sqrt x)
;   (define (good-enough? guess)
;     (< (abs (- (square guess) x)) 0.001))
;   (define (improve guess)
;     (average guess (/ x guess)))
;   (define (sqrt-iter guess)
;     (if (good-enough? guess)
;         guess
;         (sqrt-iter (improve guess))))
;   (sqrt-iter 1.0))

(define (run-exercise)
  (error "Exercise 5.3: implement the requested program and a test query."))

(run-exercise)

(load-project "/reference.scm")

; Exercise 5.4: write your solution here.
; Complete run-exercise with a test of your procedures, or replace the query.
; Source excerpts from the exercise (comments, not expected-output code):
; (define (expt b n)
;   (if (= n 0)
;       1
;       (* b (expt b (- n 1)))))
;
; (define (expt b n)
;   (define (expt-iter counter product)
;     (if (= counter 0)
;         product
;         (expt-iter (- counter 1) (* b product))))
;   (expt-iter n 1))

(define (run-exercise)
  (error "Exercise 5.4: implement the requested program and a test query."))

(run-exercise)

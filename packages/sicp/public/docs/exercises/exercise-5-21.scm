(load-project "/reference.scm")

; Exercise 5.21: write your solution here.
; Complete run-exercise with a test of your procedures, or replace the query.
; Source excerpts from the exercise (comments, not expected-output code):
; (define (count-leaves tree)
;   (cond ((null? tree) 0)
;         ((not (pair? tree)) 1)
;         (else (+ (count-leaves (car tree))
;                  (count-leaves (cdr tree))))))
;
; (define (count-leaves tree)
;   (define (count-iter tree n)
;     (cond ((null? tree) n)
;           ((not (pair? tree)) (+ n 1))
;           (else (count-iter (cdr tree)
;                             (count-iter (car tree) n)))))
;   (count-iter tree 0))

(define (run-exercise)
  (error "Exercise 5.21: implement the requested program and a test query."))

(run-exercise)

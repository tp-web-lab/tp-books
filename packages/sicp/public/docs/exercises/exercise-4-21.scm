(load-project "/reference.scm")

; Exercise 4.21: write your solution here.
; Complete run-exercise with a test of your procedures, or replace the query.
; Source excerpts from the exercise (comments, not expected-output code):
; (define (f x)
;    (letrec ((even?
;                (lambda (n)
;                   (if (= n 0)
;                       true
;                       (odd? (- n 1)))))
;             (odd?
;                (lambda (n)
;                   (if (= n 0)
;                       false
;                       (even? (- n 1))))))
;       $\langle$rest of body of$\rangle$ f))
;
; (letrec ((var$_{1}$ exp$_{1}$) $\ldots$ (var$_{n}$ exp$_{n}$))
;     body)
;
; (letrec ((fact
;             (lambda (n)
;                (if (= n 1)
;                    1
;                    (* n (fact (- n 1)))))))
;         (fact 10))

(define (run-exercise)
  (error "Exercise 4.21: implement the requested program and a test query."))

(run-exercise)

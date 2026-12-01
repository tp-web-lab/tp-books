(load-project "/reference.scm")

; Exercise 4.55: write your solution here.
; Complete run-exercise with a test of your procedures, or replace the query.
; Source excerpts from the exercise (comments, not expected-output code):
; (define (require? exp) (tagged-list? exp 'require))
; 
; (define (require-predicate exp) (cadr exp))
;
; ((require? exp) (analyze-require exp))
;
; (define (analyze-require exp)
;   (let ((pproc (analyze (require-predicate exp))))
;     (lambda (env succeed fail)
;       (pproc env
;              (lambda (pred-value fail2)
;                (if ??
;                    ??
;                    (succeed 'ok fail2)))
;              fail))))

(define (run-exercise)
  (error "Exercise 4.55: implement the requested program and a test query."))

(run-exercise)

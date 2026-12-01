(load-project "/reference.scm")

(define (application? exp) (tagged-list? exp 'call))
(define (operator exp) (cadr exp))
(define (operands exp) (cddr exp))

(define (run-exercise)
  (eval '(begin (define x 3) (call + x 4)) the-global-environment))

(run-exercise)

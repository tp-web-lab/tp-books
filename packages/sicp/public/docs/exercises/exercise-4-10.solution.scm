(load-project "/reference.scm")

(define (lambda? exp) (tagged-list? exp 'function))
(define (make-lambda parameters body) (cons 'function (cons parameters body)))
(define (application? exp) (tagged-list? exp 'call))
(define (operator exp) (cadr exp))
(define (operands exp) (cddr exp))

(define (run-exercise)
  (eval '(call (function (x) (call * x x)) 7) the-global-environment))

(run-exercise)

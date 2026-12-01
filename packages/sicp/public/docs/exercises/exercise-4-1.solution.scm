(load-project "/reference.scm")

(define (values-left exps env)
 (if (null? exps) '() (let ((first (eval (car exps) env))) (cons first (values-left (cdr exps) env)))))
(define (values-right exps env)
 (if (null? exps) '() (let ((rest (values-right (cdr exps) env))) (cons (eval (car exps) env) rest))))
(define (check-order collector)
 (let ((env (setup-environment)))
  (eval '(define counter 0) env)
  (collector '((begin (set! counter (+ counter 1)) counter) (begin (set! counter (+ counter 1)) counter)) env)))

(define (run-exercise)
  (list (check-order values-left) (check-order values-right)))

(run-exercise)

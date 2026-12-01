(load-project "/reference.scm")

(define (let->combination exp)
 (cons (cons 'lambda (cons (map car (cadr exp)) (cddr exp))) (map cadr (cadr exp))))
(define original-eval eval)
(define (eval exp env)
 (if (tagged-list? exp 'let) (eval (let->combination exp) env) (original-eval exp env)))

(define (run-exercise)
  (eval '(let ((x 3) (y 4)) (+ x y)) the-global-environment))

(run-exercise)

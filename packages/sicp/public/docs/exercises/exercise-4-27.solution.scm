(load-project "/reference.scm")

(define original-eval eval)
(define (eval exp env)
 (if (tagged-list? exp 'unless) (eval (list 'if (cadr exp) (cadddr exp) (caddr exp)) env) (original-eval exp env)))

(define (run-exercise)
  (actual-value '(unless false 42 (/ 1 0)) the-global-environment))

(run-exercise)

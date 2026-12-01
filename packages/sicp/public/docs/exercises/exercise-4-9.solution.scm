(load-project "/reference.scm")

(define (while->combination exp)
 (let ((loop-name (gensym)))
  (list (list 'lambda '()
    (list 'define (list loop-name) (list 'if (cadr exp) (cons 'begin (append (cddr exp) (list (list loop-name)))) 'false))
    (list loop-name)))))
(define original-eval eval)
(define (eval exp env)
 (if (tagged-list? exp 'while) (eval (while->combination exp) env) (original-eval exp env)))

(define (run-exercise)
  (eval '(begin (define n 0) (while (< n 5) (set! n (+ n 1))) n) the-global-environment))

(run-exercise)

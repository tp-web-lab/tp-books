(load-project "/reference.scm")

(define (let->combination exp)
 (cons (cons 'lambda (cons (map car (cadr exp)) (cddr exp))) (map cadr (cadr exp))))
(define ordinary-let->combination let->combination)
(define (let->combination exp)
 (if (symbol? (cadr exp))
  (let* ((name (cadr exp)) (bindings (caddr exp)) (temps (map (lambda(b)(gensym)) bindings)))
   (cons (cons 'lambda (cons temps
    (list (list 'define (cons name (map car bindings)) (cons 'begin (cdddr exp))) (cons name temps)))) (map cadr bindings)))
  (ordinary-let->combination exp)))
(define original-eval eval)
(define (eval exp env)
 (if (tagged-list? exp 'let) (eval (let->combination exp) env) (original-eval exp env)))

(define (run-exercise)
  (eval '(let loop ((n 5) (p 1)) (if (= n 0) p (loop (- n 1) (* n p)))) the-global-environment))

(run-exercise)

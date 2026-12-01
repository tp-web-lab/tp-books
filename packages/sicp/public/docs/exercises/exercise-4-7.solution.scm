(load-project "/reference.scm")

(define (let->combination exp)
 (cons (cons 'lambda (cons (map car (cadr exp)) (cddr exp))) (map cadr (cadr exp))))
(define (let*->nested-lets exp)
 (let loop ((bindings (cadr exp)))
  (if (null? bindings) (cons 'let (cons '() (cddr exp)))
   (list 'let (list (car bindings)) (loop (cdr bindings))))))
(define original-eval eval)
(define (eval exp env)
 (cond ((tagged-list? exp 'let*) (eval (let*->nested-lets exp) env))
 ((tagged-list? exp 'let) (eval (let->combination exp) env)) (else (original-eval exp env))))

(define (run-exercise)
  (eval '(let* ((x 3) (y (+ x 2))) (* x y)) the-global-environment))

(run-exercise)

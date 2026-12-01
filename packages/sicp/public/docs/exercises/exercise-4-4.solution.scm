(load-project "/reference.scm")

(define original-eval eval)
(define (eval exp env)
 (cond ((tagged-list? exp 'and)
   (let loop ((xs (cdr exp)) (last #t))
    (if (null? xs) last (let ((v (eval (car xs) env))) (if (false? v) #f (loop (cdr xs) v))))))
 ((tagged-list? exp 'or)
   (let loop ((xs (cdr exp)))
    (if (null? xs) #f (let ((v (eval (car xs) env))) (if (true? v) v (loop (cdr xs)))))))
 (else (original-eval exp env))))

(define (run-exercise)
  (eval '(list (and) (or) (and 1 2) (or false 7 (/ 1 0))) the-global-environment))

(run-exercise)

(load-project "/reference.scm")

(define unassigned '*unassigned*)
(define old-lookup lookup-variable-value)
(define (lookup-variable-value var env)
 (let ((v (old-lookup var env))) (if (eq? v unassigned) (error "Unassigned variable" var) v)))
(define (scan-out-defines body)
 (let ((defs (filter definition? body)) (others (filter (lambda(e)(not (definition? e))) body)))
  (if (null? defs) body
   (list (cons (cons 'lambda (cons (map definition-variable defs)
     (append (map (lambda(d)(list 'set! (definition-variable d) (definition-value d))) defs) others)))
     (map (lambda(d)(list 'quote unassigned)) defs))))))
(define original-make-procedure make-procedure)
(define (make-procedure params body env) (original-make-procedure params (scan-out-defines body) env))

(define (run-exercise)
  (eval '((lambda(n) (define (even n) (if (= n 0) true (odd (- n 1)))) (define (odd n) (if (= n 0) false (even (- n 1)))) (even n)) 10) the-global-environment))

(run-exercise)

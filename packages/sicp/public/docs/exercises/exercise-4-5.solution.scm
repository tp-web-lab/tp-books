(load-project "/reference.scm")

(define original-expand-clauses expand-clauses)
(define (expand-clauses clauses)
 (if (null? clauses) 'false
  (let ((clause (car clauses)) (rest (cdr clauses)))
   (if (and (pair? (cdr clause)) (eq? (cadr clause) '=>))
    (let ((tmp (gensym)))
     (list (list 'lambda (list tmp) (make-if tmp (list (caddr clause) tmp) (expand-clauses rest))) (car clause)))
    (original-expand-clauses clauses)))))

(define (run-exercise)
  (eval '(cond ((+ 2 3) => (lambda(x)(* x x))) (else 0)) the-global-environment))

(run-exercise)

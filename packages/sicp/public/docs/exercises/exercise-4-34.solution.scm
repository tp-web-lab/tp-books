(load-project "/reference.scm")

(define (lazy-cons head tail) (vector head tail))
(define (lazy-car pair) (force (vector-ref pair 0)))
(define (lazy-cdr pair) (force (vector-ref pair 1)))
(define-syntax lazy-pair (syntax-rules () ((_ head tail) (lazy-cons (delay head) (delay tail)))))
(define (lazy-quote datum)
 (if (pair? datum) (lazy-pair (lazy-quote (car datum)) (lazy-quote (cdr datum))) datum))

(define (run-exercise)
  (lazy-car (lazy-cdr (lazy-quote '(a b c)))))

(run-exercise)

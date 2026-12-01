(load-project "/reference.scm")

(define (lazy-cons head tail) (vector head tail))
(define (lazy-car pair) (force (vector-ref pair 0)))
(define (lazy-cdr pair) (force (vector-ref pair 1)))
(define-syntax lazy-pair (syntax-rules () ((_ head tail) (lazy-cons (delay head) (delay tail)))))
(define example (lazy-pair (/ 1 0) (lazy-pair 7 '())))

(define (run-exercise)
  (lazy-car (lazy-cdr example)))

(run-exercise)

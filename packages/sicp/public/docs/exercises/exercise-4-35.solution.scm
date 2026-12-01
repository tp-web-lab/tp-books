(load-project "/reference.scm")

(define (lazy-cons head tail) (vector head tail))
(define (lazy-car pair) (force (vector-ref pair 0)))
(define (lazy-cdr pair) (force (vector-ref pair 1)))
(define-syntax lazy-pair (syntax-rules () ((_ head tail) (lazy-cons (delay head) (delay tail)))))
(define (lazy-preview xs limit)
 (cond ((null? xs) '()) ((= limit 0) '(…))
 (else (cons (lazy-car xs) (lazy-preview (lazy-cdr xs) (- limit 1))))))
(define (integers-from n) (lazy-pair n (integers-from (+ n 1))))

(define (run-exercise)
  (lazy-preview (integers-from 1) 4))

(run-exercise)

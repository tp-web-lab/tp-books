(define (element-of-set? x set) (and (member x set) #t))
(define (adjoin-set x set) (if (element-of-set? x set) set (cons x set)))
(define (union-set a b) (if (null? a) b (union-set (cdr a) (adjoin-set (car a) b))))
(define (intersection-set a b) (filter (lambda(x)(element-of-set? x b)) a))
(define (adjoin-set x set) (cons x set))
(define (union-set a b) (append a b))

(define (run-exercise)
  (list (adjoin-set 1 '(1 2)) (union-set '(1 2) '(2 3)) (intersection-set '(1 2 2) '(2 3))))

(define (element-of-set? x set) (and (member x set) #t))
(define (adjoin-set x set) (if (element-of-set? x set) set (cons x set)))
(define (union-set a b) (if (null? a) b (union-set (cdr a) (adjoin-set (car a) b))))
(define (intersection-set a b) (filter (lambda(x)(element-of-set? x b)) a))

(define (run-exercise)
  (sort (union-set '(1 2 3) '(2 3 4)) <))

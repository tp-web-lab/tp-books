(define (square-list xs) (if (null? xs) '() (cons (* (car xs) (car xs)) (square-list (cdr xs)))))
(define (square-list-map xs) (map (lambda(x)(* x x)) xs))

(define (run-exercise)
  (list (square-list '(1 2 3)) (square-list-map '(1 2 3))))

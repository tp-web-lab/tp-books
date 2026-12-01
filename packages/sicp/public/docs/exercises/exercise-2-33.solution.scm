(define (accumulate op initial xs) (if (null? xs) initial (op (car xs) (accumulate op initial (cdr xs)))))
(define (fold-left op initial xs) (if (null? xs) initial (fold-left op (op initial (car xs)) (cdr xs))))
(define (map-acc p xs) (accumulate (lambda(x y)(cons (p x) y)) '() xs))
(define (append-acc a b) (accumulate cons b a))
(define (length-acc xs) (accumulate (lambda(x n)(+ n 1)) 0 xs))

(define (run-exercise)
  (list (map-acc (lambda(x)(* x x)) '(1 2 3)) (append-acc '(a b) '(c)) (length-acc '(a b c))))

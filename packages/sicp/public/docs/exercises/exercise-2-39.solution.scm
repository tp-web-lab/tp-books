(define (accumulate op initial xs) (if (null? xs) initial (op (car xs) (accumulate op initial (cdr xs)))))
(define (fold-left op initial xs) (if (null? xs) initial (fold-left op (op initial (car xs)) (cdr xs))))
(define (reverse-right xs) (accumulate (lambda(x y)(append y (list x))) '() xs))
(define (reverse-left xs) (fold-left (lambda(x y)(cons y x)) '() xs))

(define (run-exercise)
  (list (reverse-right '(1 2 3)) (reverse-left '(1 2 3))))

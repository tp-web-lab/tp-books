(define (accumulate op initial xs) (if (null? xs) initial (op (car xs) (accumulate op initial (cdr xs)))))
(define (fold-left op initial xs) (if (null? xs) initial (fold-left op (op initial (car xs)) (cdr xs))))
(define (horner-eval x coefficients) (accumulate (lambda(a higher)(+ a (* x higher))) 0 coefficients))

(define (run-exercise)
  (horner-eval 2 '(1 3 0 5 0 1)))

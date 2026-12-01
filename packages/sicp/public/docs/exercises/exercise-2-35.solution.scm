(define (accumulate op initial xs) (if (null? xs) initial (op (car xs) (accumulate op initial (cdr xs)))))
(define (fold-left op initial xs) (if (null? xs) initial (fold-left op (op initial (car xs)) (cdr xs))))
(define (count-leaves tree)
 (accumulate + 0 (map (lambda(x)(cond ((null? x) 0) ((pair? x) (count-leaves x)) (else 1))) tree)))

(define (run-exercise)
  (count-leaves '((1 2) (3 4) ())))

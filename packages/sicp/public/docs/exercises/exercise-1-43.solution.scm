(define (compose f g) (lambda(x)(f (g x))))
(define (repeated f n)
 (if (= n 0) (lambda(x)x) (compose f (repeated f (- n 1)))))

(define (run-exercise)
  ((repeated (lambda(x)(* x x)) 2) 5))

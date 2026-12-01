(define (compose f g) (lambda(x)(f (g x))))
(define (repeated f n)
 (if (= n 0) (lambda(x)x) (compose f (repeated f (- n 1)))))

(define (run-exercise)
  ((compose (lambda(x)(* x x)) (lambda(x)(+ x 1))) 6))

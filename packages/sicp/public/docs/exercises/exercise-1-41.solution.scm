(define (double f) (lambda(x)(f (f x))))
(define (inc x) (+ x 1))

(define (run-exercise)
  (((double (double double)) inc) 5))

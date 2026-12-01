(define zero (lambda(f)(lambda(x)x)))
(define one (lambda(f)(lambda(x)(f x))))
(define two (lambda(f)(lambda(x)(f (f x)))))
(define (church-add m n) (lambda(f)(lambda(x)((m f) ((n f) x)))))
(define (church->integer n) ((n (lambda(x)(+ x 1))) 0))

(define (run-exercise)
  (church->integer (church-add one two)))

(define (compose f g) (lambda(x)(f (g x))))
(define (repeated f n)
 (if (= n 0) (lambda(x)x) (compose f (repeated f (- n 1)))))
(define dx 1e-5)
(define (smooth f) (lambda(x)(/ (+ (f (- x dx)) (f x) (f (+ x dx))) 3)))
(define (n-fold-smooth f n) ((repeated smooth n) f))

(define (run-exercise)
  (< (abs (- ((n-fold-smooth (lambda(x)(* x x)) 4) 2) 4)) 1e-8))

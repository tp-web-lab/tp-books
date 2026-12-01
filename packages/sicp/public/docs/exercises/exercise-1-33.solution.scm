(define (filtered-accumulate keep? combine zero term a next b)
 (if (> a b) zero (combine (if (keep? a) (term a) zero) (filtered-accumulate keep? combine zero term (next a) next b))))
(define (prime? n) (and (> n 1) (let loop ((d 2)) (or (> (* d d) n) (and (not (= (remainder n d) 0)) (loop (+ d 1)))))))

(define (run-exercise)
  (list (filtered-accumulate prime? + 0 (lambda (x) (* x x)) 2 (lambda(x)(+ x 1)) 10) (filtered-accumulate (lambda(x)(= (gcd x 10) 1)) * 1 (lambda(x)x) 1 (lambda(x)(+ x 1)) 9)))

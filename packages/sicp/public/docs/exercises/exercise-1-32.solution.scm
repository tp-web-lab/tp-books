(define (accumulate combine zero term a next b)
 (if (> a b) zero (combine (term a) (accumulate combine zero term (next a) next b))))
(define (accumulate-iter combine zero term a next b)
 (let loop ((a a) (result zero)) (if (> a b) result (loop (next a) (combine result (term a))))))
(define (inc x) (+ x 1))
(define (identity x) x)

(define (run-exercise)
  (list (accumulate + 0 identity 1 inc 10) (accumulate-iter * 1 identity 1 inc 5)))

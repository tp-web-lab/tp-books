(define (simpson f a b n)
 (if (or (<= n 0) (odd? n)) (error "n must be positive and even")
  (let ((h (/ (- b a) n)))
   (* (/ h 3) (let loop ((k 0) (sum 0))
    (if (> k n) sum (loop (+ k 1) (+ sum (* (cond ((or (= k 0) (= k n)) 1) ((odd? k) 4) (else 2)) (f (+ a (* k h))))))))))))

(define (run-exercise)
  (simpson (lambda (x) (* x x x)) 0 1 100))

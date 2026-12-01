(define (sum-two-largest a b c)
  (let ((m (min a b c))) (- (+ (* a a) (* b b) (* c c)) (* m m))))

(define (run-exercise)
  (list (sum-two-largest 1 2 3) (sum-two-largest -3 -2 -1) (sum-two-largest 2 2 1)))

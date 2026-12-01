(define (arithmetic-cons a b) (* (expt 2 a) (expt 3 b)))
(define (factor-count n p) (let loop ((n n) (count 0)) (if (= (remainder n p) 0) (loop (/ n p) (+ count 1)) count)))
(define (arithmetic-car n) (factor-count n 2))
(define (arithmetic-cdr n) (factor-count n 3))

(define (run-exercise)
  (let ((p (arithmetic-cons 5 7))) (list (arithmetic-car p) (arithmetic-cdr p))))

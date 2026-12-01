(define (make-rat n d)
 (if (= d 0) (error "Zero denominator")
  (let* ((g (gcd (abs n) (abs d))) (sign (if (< d 0) -1 1))) (cons (* sign (/ n g)) (* sign (/ d g))))))
(define numer car)
(define denom cdr)

(define (run-exercise)
  (list (make-rat 2 -4) (make-rat -2 -4) (make-rat 0 -5)))

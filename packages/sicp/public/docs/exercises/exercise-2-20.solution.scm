(define (same-parity x . xs) (cons x (filter (lambda(y)(= (remainder (abs y) 2) (remainder (abs x) 2))) xs)))

(define (run-exercise)
  (list (same-parity 1 2 3 4 5 6 7) (same-parity 2 3 4 5 6 7)))

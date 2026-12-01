(define (last-pair xs) (if (null? (cdr xs)) xs (last-pair (cdr xs))))

(define (run-exercise)
  (last-pair '(23 72 149 34)))

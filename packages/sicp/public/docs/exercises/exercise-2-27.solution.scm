(define (deep-reverse x) (if (pair? x) (map deep-reverse (reverse x)) x))

(define (run-exercise)
  (deep-reverse '((1 2) (3 4))))

(define (fast-mul a b)
 (let loop ((a (if (< b 0) (- a) a)) (b (abs b)) (sum 0))
 (cond ((= b 0) sum) ((even? b) (loop (+ a a) (/ b 2) sum))
 (else (loop a (- b 1) (+ sum a))))))

(define (run-exercise)
  (list (fast-mul 13 17) (fast-mul 5 -6)))

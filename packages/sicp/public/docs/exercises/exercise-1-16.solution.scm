(define (fast-expt b n)
 (let loop ((b b) (n n) (a 1))
  (cond ((= n 0) a) ((even? n) (loop (* b b) (/ n 2) a))
        (else (loop b (- n 1) (* a b))))))

(define (run-exercise)
  (list (fast-expt 2 10) (fast-expt 7 0)))

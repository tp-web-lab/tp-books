(define (fib n)
 (let loop ((a 1) (b 0) (p 0) (q 1) (n n))
  (cond ((= n 0) b)
   ((even? n) (loop a b (+ (* p p) (* q q)) (+ (* 2 p q) (* q q)) (/ n 2)))
   (else (loop (+ (* b q) (* a q) (* a p)) (+ (* b p) (* a q)) p q (- n 1))))))

(define (run-exercise)
  (list (fib 0) (fib 10) (fib 20)))

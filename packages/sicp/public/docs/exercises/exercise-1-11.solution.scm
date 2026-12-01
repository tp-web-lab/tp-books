(define (f-rec n) (if (< n 3) n (+ (f-rec (- n 1)) (* 2 (f-rec (- n 2))) (* 3 (f-rec (- n 3))))))
(define (f-iter n)
 (let loop ((a 2) (b 1) (c 0) (k n))
  (if (= k 0) c (loop (+ a (* 2 b) (* 3 c)) a b (- k 1)))))

(define (run-exercise)
  (list (f-rec 8) (f-iter 8)))

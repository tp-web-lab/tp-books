(define (cont-frac n d k)
 (let loop ((i k) (result 0)) (if (= i 0) result (loop (- i 1) (/ (n i) (+ (d i) result))))))
(define (cont-frac-rec n d k)
 (let loop ((i 1)) (if (> i k) 0 (/ (n i) (+ (d i) (loop (+ i 1)))))))
(define (e-approx k) (+ 2 (cont-frac (lambda(i)1.0) (lambda(i)(if (= (remainder i 3) 2) (* 2 (/ (+ i 1) 3)) 1)) k)))

(define (run-exercise)
  (< (abs (- (e-approx 20) (exp 1))) 1e-10))

(define (cont-frac n d k)
 (let loop ((i k) (result 0)) (if (= i 0) result (loop (- i 1) (/ (n i) (+ (d i) result))))))
(define (cont-frac-rec n d k)
 (let loop ((i 1)) (if (> i k) 0 (/ (n i) (+ (d i) (loop (+ i 1)))))))
(define (tan-cf x k) (cont-frac (lambda(i)(if (= i 1) x (- (* x x)))) (lambda(i)(- (* 2 i) 1)) k))

(define (run-exercise)
  (< (abs (- (tan-cf 0.7 20) (tan 0.7))) 1e-10))

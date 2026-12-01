(define (cont-frac n d k)
 (let loop ((i k) (result 0)) (if (= i 0) result (loop (- i 1) (/ (n i) (+ (d i) result))))))
(define (cont-frac-rec n d k)
 (let loop ((i 1)) (if (> i k) 0 (/ (n i) (+ (d i) (loop (+ i 1)))))))

(define (run-exercise)
  (list (< (abs (- (cont-frac (lambda(i)1.0) (lambda(i)1.0) 20) (/ 2 (+ 1 (sqrt 5))))) 1e-8) (= (cont-frac (lambda(i)1) (lambda(i)1) 10) (cont-frac-rec (lambda(i)1) (lambda(i)1) 10))))

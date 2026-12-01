(define (square x) (* x x))

(define (good-enough? guess x)
  (< (abs (- (square guess) x)) 0.001))

(define (average x y)
  (/ (+ x y) 2))

(define (improve guess x)
  (average guess (/ x guess)))

(define (sqrt-iter guess x)
  (if (good-enough? guess x)
      guess
      (sqrt-iter (improve guess x) x)))

(define (sqrt x)
  (sqrt-iter 1.0 x))

(define (abs x)
  (cond ((> x 0) x)
        ((= x 0) 0)
        ((< x 0) (- x))))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (sqrt 9))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (sqrt (+ 100 37)))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (sqrt (+ (sqrt 2) (sqrt 3))))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (square (sqrt 1000))
)
)

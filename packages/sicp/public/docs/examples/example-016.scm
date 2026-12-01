(define (sum term a next b)
  (if (> a b)
      0
      (+ (term a)
         (sum term (next a) next b))))

(define (integral f a b dx)
  (define (add-dx x) (+ x dx))
  (* (sum f (+ a (/ dx 2)) add-dx b)
     dx))

(define (cube x) (* x x x))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (integral cube 0 1 0.01))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (integral cube 0 1 0.001)
)
)

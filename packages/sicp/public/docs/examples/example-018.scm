(define (f g)
  (g 2))

(define (square y) (* y y))

(define (square x) (* x x))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (f square))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (f (lambda (z) (* z (+ z 1))))
)
)

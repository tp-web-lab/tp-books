(define (square x) (* x x))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (square 21))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (square (+ 2 5)))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (square (square 3))
)
)

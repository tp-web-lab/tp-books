(define a 1)

(define b 2)

(define a 1)

(define b 2)

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (list a b))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (list 'a 'b))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (list 'a b)
)
)

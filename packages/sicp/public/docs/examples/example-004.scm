(define size 2)

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result size)) (if (not (eq? result #void)) (begin (write result) (newline))))
  (* 5 size)
)
)

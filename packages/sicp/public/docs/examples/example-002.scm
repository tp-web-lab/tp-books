

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (+ 21 35 12 7))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (* 25 4 12)
)
)

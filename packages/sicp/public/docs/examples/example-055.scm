

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (car '(a b c)))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (cdr '(a b c))
)
)

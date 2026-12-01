(define x (cons 1 2))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (car x))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (cdr x)
)
)

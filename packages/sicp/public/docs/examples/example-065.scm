(define (make-simplified-withdraw balance)
  (lambda (amount)
    (set! balance (- balance amount))
    balance))

(define W (make-simplified-withdraw 25))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (W 20))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (W 10)
)
)

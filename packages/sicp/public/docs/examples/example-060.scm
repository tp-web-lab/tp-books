(define (make-withdraw balance)
   (lambda (amount)
      (if (>= balance amount)
         (begin (set! balance (- balance amount))
                balance)
         "Insufficient funds")))

(define W1 (make-withdraw 100))

(define W2 (make-withdraw 100))

(define W1 (make-withdraw 100))
(define W2 (make-withdraw 100))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (W1 50))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (W2 70))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (W2 40))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (W1 40)
)
)

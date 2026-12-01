(define balance 100)

(define (withdraw amount)
   (if (>= balance amount)
     (begin (set! balance (- balance amount))
            balance)
     "Insufficient funds"))

(define balance 100)

(define (withdraw amount)
   (if (>= balance amount)
     (begin (set! balance (- balance amount))
            balance)
     "Insufficient funds"))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (withdraw 25))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (withdraw 25))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (withdraw 60))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (withdraw 15)
)
)

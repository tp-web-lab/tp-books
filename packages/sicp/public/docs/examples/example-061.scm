(define (make-account balance)
   (define (withdraw amount)
      (if (>= balance amount)
         (begin (set! balance (- balance amount))
                balance)
            "Insufficient funds"))
   (define (deposit amount)
      (set! balance (+ balance amount))
      balance)
   (define (dispatch m)
      (cond ((eq? m 'withdraw) withdraw)
            ((eq? m 'deposit) deposit)
            (else (error "Unknown request - - MAKE-ACCOUNT"
                   m))))
   dispatch)

(define acc (make-account 100))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result ((acc 'withdraw) 50))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result ((acc 'withdraw) 60))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result ((acc 'deposit) 40))) (if (not (eq? result #void)) (begin (write result) (newline))))
  ((acc 'withdraw) 60)
)
)

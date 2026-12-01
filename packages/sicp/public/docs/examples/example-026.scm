(define x (cons 1 2))

(define y (cons 3 4))

(define z (cons x y))

(define x (cons 1 2))

(define y (cons 3 4))

(define z (cons x y))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (car (car z)))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (car (cdr z))
)
)

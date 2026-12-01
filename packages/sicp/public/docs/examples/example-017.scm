(define (square y) (* y y))

(define (square x) (* x x))

; Run the successive queries in the order shown in the book.
(define (run-example)
  ((lambda (x y z) (+ x y (square z))) 
 1 2 3)
)

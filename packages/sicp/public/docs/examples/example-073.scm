(define x (list 'a 'b))

(define z1 (cons x x))

(define (set-to-wow! x)
  (set-car! (car x) 'wow)
  x)

(define z2 (cons (list 'a 'b) (list 'a 'b)))

(define x (list 'a 'b))
(define z1 (cons x x))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result z1)) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (set-to-wow! z1))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result z2)) (if (not (eq? result #void)) (begin (write result) (newline))))
  (set-to-wow! z2)
)
)

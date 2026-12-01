(define one-through-four (list 1 2 3 4))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (car one-through-four))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (cdr one-through-four))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (car (cdr one-through-four)))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (cons 10 one-through-four))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (cons 5 one-through-four)
)
)

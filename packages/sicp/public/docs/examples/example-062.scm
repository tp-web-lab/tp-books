(define (make-accumulator sum)
  (lambda (value) (set! sum (+ sum value)) sum))

(define A (make-accumulator 5))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (A 10))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (A 10)
)
)

; TP adaptation: Editable reference implementation supplied by TP for this exercise; not original book text.
(define (make-accumulator sum)
  (lambda (value) (set! sum (+ sum value)) sum))


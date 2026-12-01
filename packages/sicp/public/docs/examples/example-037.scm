;; same-parity to be given by student

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (same-parity 1 2 3 4 5 6 7))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (same-parity 2 3 4 5 6 7)
)
)

; TP adaptation: Editable reference implementation supplied by TP for this exercise; not original book text.
(define (same-parity first . rest)
  (cons first (filter (lambda (x) (= (modulo x 2) (modulo first 2))) rest)))


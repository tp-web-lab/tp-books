(define x (list (list 1 2) (list 3 4)))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result x)) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (reverse x))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (deep-reverse x)
)
)

; TP adaptation: Editable reference implementation supplied by TP for this exercise; not original book text.
(define (deep-reverse tree)
  (if (pair? tree) (map deep-reverse (reverse tree)) tree))

